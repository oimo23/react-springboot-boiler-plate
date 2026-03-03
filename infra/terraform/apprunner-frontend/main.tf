terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.90"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

locals {
  backend_api_base_url            = "https://${aws_apprunner_service.backend.service_url}"
  effective_frontend_api_base_url = var.frontend_api_base_url != "" ? var.frontend_api_base_url : local.backend_api_base_url
}

data "aws_caller_identity" "current" {}

data "aws_vpc" "default" {
  default = true
}

data "aws_subnets" "default_vpc" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.default.id]
  }
}

data "aws_iam_policy_document" "apprunner_assume_role" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["build.apprunner.amazonaws.com", "tasks.apprunner.amazonaws.com"]
    }
  }
}

data "aws_iam_policy_document" "apprunner_assume_role_build_only" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["build.apprunner.amazonaws.com"]
    }
  }
}

resource "aws_ecr_repository" "frontend" {
  name                 = "nosis-frontend"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecr_repository" "backend" {
  name                 = "nosis-backend"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_iam_role" "apprunner_ecr_access" {
  name               = "nosis-apprunner-ecr-access-role"
  assume_role_policy = data.aws_iam_policy_document.apprunner_assume_role.json
}

resource "aws_iam_role_policy_attachment" "apprunner_ecr_access" {
  role       = aws_iam_role.apprunner_ecr_access.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSAppRunnerServicePolicyForECRAccess"
}

resource "aws_iam_role" "apprunner_ecr_access_backend" {
  name               = "nosis-apprunner-ecr-access-role-backend"
  assume_role_policy = data.aws_iam_policy_document.apprunner_assume_role_build_only.json
}

resource "aws_iam_role_policy_attachment" "apprunner_ecr_access_backend" {
  role       = aws_iam_role.apprunner_ecr_access_backend.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSAppRunnerServicePolicyForECRAccess"
}

resource "aws_security_group" "apprunner_vpc_connector" {
  name        = "nosis-apprunner-vpc-connector-sg"
  description = "Security group for App Runner VPC connector"
  vpc_id      = data.aws_vpc.default.id

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_apprunner_vpc_connector" "backend" {
  vpc_connector_name = "nosis-backend-vpc-connector"
  subnets            = data.aws_subnets.default_vpc.ids
  security_groups    = [aws_security_group.apprunner_vpc_connector.id]
}

resource "aws_security_group" "rds" {
  name        = "nosis-rds-sg"
  description = "Allow PostgreSQL from App Runner VPC connector"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.apprunner_vpc_connector.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_db_subnet_group" "postgres" {
  name       = "nosis-postgres-subnet-group"
  subnet_ids = data.aws_subnets.default_vpc.ids
}

resource "aws_db_instance" "postgres" {
  identifier             = "nosis-postgres"
  allocated_storage      = 20
  max_allocated_storage  = 100
  engine                 = "postgres"
  engine_version         = "16.12"
  instance_class         = var.db_instance_class
  db_name                = var.db_name
  username               = var.db_username
  password               = var.db_password
  db_subnet_group_name   = aws_db_subnet_group.postgres.name
  vpc_security_group_ids = [aws_security_group.rds.id]
  publicly_accessible    = false
  skip_final_snapshot    = true
  deletion_protection    = false
  apply_immediately      = true
}

resource "null_resource" "build_and_push_backend_image" {
  triggers = {
    repository_url      = aws_ecr_repository.backend.repository_url
    image_tag           = var.image_tag
    dockerfile_sha      = filesha256("${path.module}/../../../backend/deploy/Dockerfile.apprunner")
    src_sha             = sha256(join("", [for f in fileset("${path.module}/../../../backend/src", "**") : filesha256("${path.module}/../../../backend/src/${f}")]))
    build_gradle_sha    = filesha256("${path.module}/../../../backend/build.gradle")
    settings_gradle_sha = filesha256("${path.module}/../../../backend/settings.gradle")
  }

  provisioner "local-exec" {
    command = <<-EOT
      set -e
      BACKEND_DIR="${path.module}/../../../backend"
      cd "$BACKEND_DIR"
      ./gradlew clean bootJar
      aws ecr get-login-password --region ${var.aws_region} | docker login --username AWS --password-stdin ${aws_ecr_repository.backend.repository_url}
      docker build --platform linux/amd64 -f deploy/Dockerfile.apprunner -t ${aws_ecr_repository.backend.repository_url}:${var.image_tag} .
      docker push ${aws_ecr_repository.backend.repository_url}:${var.image_tag}
    EOT
  }
}

resource "aws_apprunner_service" "backend" {
  service_name = "nosis-backend"

  source_configuration {
    authentication_configuration {
      access_role_arn = aws_iam_role.apprunner_ecr_access_backend.arn
    }

    auto_deployments_enabled = false

    image_repository {
      image_identifier      = "${aws_ecr_repository.backend.repository_url}:${var.image_tag}"
      image_repository_type = "ECR"

      image_configuration {
        port = "8080"
        runtime_environment_variables = {
          SPRING_DATASOURCE_URL            = "jdbc:postgresql://${aws_db_instance.postgres.address}:${aws_db_instance.postgres.port}/${var.db_name}"
          SPRING_DATASOURCE_USERNAME       = var.db_username
          SPRING_DATASOURCE_PASSWORD       = var.db_password
          APP_CORS_ALLOWED_ORIGIN_PATTERNS = "*"
        }
      }
    }
  }

  network_configuration {
    egress_configuration {
      egress_type       = "VPC"
      vpc_connector_arn = aws_apprunner_vpc_connector.backend.arn
    }
  }

  instance_configuration {
    cpu    = "0.25 vCPU"
    memory = "0.5 GB"
  }

  health_check_configuration {
    protocol            = "HTTP"
    path                = "/actuator/health"
    healthy_threshold   = 1
    unhealthy_threshold = 5
    interval            = 10
    timeout             = 5
  }

  depends_on = [
    null_resource.build_and_push_backend_image,
    aws_iam_role_policy_attachment.apprunner_ecr_access_backend,
    aws_db_instance.postgres
  ]
}

resource "null_resource" "build_and_push_frontend_image" {
  triggers = {
    repository_url = aws_ecr_repository.frontend.repository_url
    image_tag      = var.image_tag
    dockerfile_sha = filesha256("${path.module}/../../../frontend/deploy/Dockerfile.apprunner")
    nginxconf_sha  = filesha256("${path.module}/../../../frontend/deploy/nginx.conf")
    src_sha        = sha256(join("", [for f in fileset("${path.module}/../../../frontend/src", "**") : filesha256("${path.module}/../../../frontend/src/${f}")]))
    package_sha    = filesha256("${path.module}/../../../frontend/package-lock.json")
    api_base_url   = local.effective_frontend_api_base_url
  }

  provisioner "local-exec" {
    command = <<-EOT
      set -e
      FRONTEND_DIR="${path.module}/../../../frontend"
      cd "$FRONTEND_DIR"
      npm ci
      VITE_API_BASE_URL=${local.effective_frontend_api_base_url} npm run build
      aws ecr get-login-password --region ${var.aws_region} | docker login --username AWS --password-stdin ${aws_ecr_repository.frontend.repository_url}
      docker build --platform linux/amd64 -f deploy/Dockerfile.apprunner -t ${aws_ecr_repository.frontend.repository_url}:${var.image_tag} .
      docker push ${aws_ecr_repository.frontend.repository_url}:${var.image_tag}
    EOT
  }

  depends_on = [aws_apprunner_service.backend]
}

resource "aws_apprunner_service" "frontend" {
  service_name = "nosis-frontend"

  source_configuration {
    authentication_configuration {
      access_role_arn = aws_iam_role.apprunner_ecr_access.arn
    }

    auto_deployments_enabled = false

    image_repository {
      image_identifier      = "${aws_ecr_repository.frontend.repository_url}:${var.image_tag}"
      image_repository_type = "ECR"

      image_configuration {
        port = "8080"
      }
    }
  }

  instance_configuration {
    cpu    = "0.25 vCPU"
    memory = "0.5 GB"
  }

  depends_on = [
    null_resource.build_and_push_frontend_image,
    aws_iam_role_policy_attachment.apprunner_ecr_access
  ]
}

output "frontend_service_url" {
  value = aws_apprunner_service.frontend.service_url
}

output "backend_service_url" {
  value = aws_apprunner_service.backend.service_url
}

output "ecr_frontend_repository_url" {
  value = aws_ecr_repository.frontend.repository_url
}

output "ecr_backend_repository_url" {
  value = aws_ecr_repository.backend.repository_url
}

output "rds_endpoint" {
  value = aws_db_instance.postgres.address
}

output "account_id" {
  value = data.aws_caller_identity.current.account_id
}
