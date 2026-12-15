export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4730" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-473-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.forecourtfuelretail" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4730" as const;
export const ONTOLOGY_DISPLAY_NAME = "Forecourt Fuel Retail Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4730 retail sale of automotive fuel covering fuel-sale intake, per-jurisdiction legal-metrology and fire-safety regulatory assessment, fuel dispense through the pump, and retai" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/forecourt-fuel-retail-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FuelSaleIntake": "intakeId",
  "RegulatoryAssessment": "assessmentId",
  "DispenseRecord": "dispenseId",
  "SaleSettlement": "settlementId",
  "ForecourtOperator": "operatorId",
  "SafetyGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "record-fuel-sale-intake": {
    "objectType": "FuelSaleIntake",
    "primaryKey": "intakeId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "assessmentId"
  },
  "log-fuel-dispense": {
    "objectType": "DispenseRecord",
    "primaryKey": "dispenseId"
  },
  "finalize-sale-settlement": {
    "objectType": "SaleSettlement",
    "primaryKey": "settlementId"
  },
  "register-forecourt-operator": {
    "objectType": "ForecourtOperator",
    "primaryKey": "operatorId"
  },
  "enforce-safety-governor-rule": {
    "objectType": "SafetyGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
