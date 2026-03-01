INSERT INTO app_user (name, username, password, enabled, role)
VALUES ('Administrator', 'admin', '$2y$10$CRMPSxI7h/lQVO7J2kn02.Hj1YUH968gYnf/LR4hNpKsnAZeZvzDC', TRUE, 'ROLE_USER')
ON CONFLICT (username) DO UPDATE
SET name = EXCLUDED.name,
    password = EXCLUDED.password,
    enabled = EXCLUDED.enabled,
    role = EXCLUDED.role;

INSERT INTO app_user (name, username, password, enabled, role)
VALUES ('Alice Tanaka', 'alice', '$2y$10$CRMPSxI7h/lQVO7J2kn02.Hj1YUH968gYnf/LR4hNpKsnAZeZvzDC', TRUE, 'ROLE_USER')
ON CONFLICT (username) DO UPDATE
SET name = EXCLUDED.name,
    password = EXCLUDED.password,
    enabled = EXCLUDED.enabled,
    role = EXCLUDED.role;

INSERT INTO app_user (name, username, password, enabled, role)
VALUES ('Bob Suzuki', 'bob', '$2y$10$CRMPSxI7h/lQVO7J2kn02.Hj1YUH968gYnf/LR4hNpKsnAZeZvzDC', TRUE, 'ROLE_USER')
ON CONFLICT (username) DO UPDATE
SET name = EXCLUDED.name,
    password = EXCLUDED.password,
    enabled = EXCLUDED.enabled,
    role = EXCLUDED.role;
