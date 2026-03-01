package com.example.nosis.architecture;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;
import com.tngtech.archunit.library.Architectures;

@AnalyzeClasses(
    packages = "com.example.nosis",
    importOptions = ImportOption.DoNotIncludeTests.class)
class ArchitectureRulesTest {

  @ArchTest
  static final ArchRule layered_dependencies_are_respected =
      Architectures.layeredArchitecture()
          .consideringOnlyDependenciesInLayers()
          .layer("Presentation")
          .definedBy("..presentation..")
          .layer("Application")
          .definedBy("..application..")
          .layer("Domain")
          .definedBy("..domain..")
          .layer("Infrastructure")
          .definedBy("..infrastructure..")
          .whereLayer("Presentation")
          .mayNotBeAccessedByAnyLayer()
          .whereLayer("Application")
          .mayOnlyBeAccessedByLayers("Presentation", "Infrastructure")
          .whereLayer("Domain")
          .mayOnlyBeAccessedByLayers("Presentation", "Application", "Infrastructure")
          .whereLayer("Infrastructure")
          .mayOnlyBeAccessedByLayers("Presentation", "Application");

  @ArchTest
  static final ArchRule controllers_should_be_in_presentation_controller_package =
      classes()
          .that()
          .haveSimpleNameEndingWith("Controller")
          .should()
          .resideInAPackage("..presentation.controller..");

  @ArchTest
  static final ArchRule usecases_should_be_in_application_usecase_package =
      classes()
          .that()
          .haveSimpleNameEndingWith("UseCase")
          .should()
          .resideInAPackage("..application.usecase..");

  @ArchTest
  static final ArchRule repositories_should_be_in_infrastructure_repository_package =
      classes()
          .that()
          .areNotInterfaces()
          .and()
          .haveSimpleNameEndingWith("Repository")
          .should()
          .resideInAPackage("..infrastructure.repository..");
}
