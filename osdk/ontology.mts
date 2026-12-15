import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4730 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFuelSaleIntake = defineObject({
  apiName: "FuelSaleIntake",
  displayName: "Fuel Sale Intake",
  pluralDisplayName: "Fuel Sale Intakes",
  description: "Represents the initial fuel-sale intake record at the forecourt, capturing the transaction request and fuel type before dispense.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    fuelType: str(),
    requestedVolumeLitres: dbl(),
    intakeTimestamp: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction legal-metrology, fire-safety, and vapor-recovery regulatory assessment for a forecourt transaction.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    metrologyCompliant: bool(),
    fireSafetyScore: dbl(),
    vaporRecoveryStatus: str(),
    assessmentTimestamp: ts(),
    intakeId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispenseRecord = defineObject({
  apiName: "DispenseRecord",
  displayName: "Dispense Record",
  pluralDisplayName: "Dispense Records",
  description: "Record of fuel dispensed through the pump, including metered volume and price calculation.",
  primaryKeyPropertyApiName: "dispenseId",
  titlePropertyApiName: "dispenseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispenseId: str(),
    meteredVolumeLitres: dbl(),
    unitPricePerLitre: dbl(),
    totalAmount: dbl(),
    dispenseTimestamp: ts(),
    pumpId: str(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaleSettlement = defineObject({
  apiName: "SaleSettlement",
  displayName: "Sale Settlement",
  pluralDisplayName: "Sale Settlements",
  description: "Retail sale settlement record finalizing the fuel transaction including payment and receipt.",
  primaryKeyPropertyApiName: "settlementId",
  titlePropertyApiName: "settlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    settlementId: str(),
    paymentMethod: str(),
    settlementAmount: dbl(),
    settlementTimestamp: ts(),
    receiptIssued: bool(),
    dispenseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForecourtOperator = defineObject({
  apiName: "ForecourtOperator",
  displayName: "Forecourt Operator",
  pluralDisplayName: "Forecourt Operators",
  description: "Community operator entity responsible for managing forecourt operations and regulatory compliance.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    licenseNumber: str(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernor = defineObject({
  apiName: "SafetyGovernor",
  displayName: "Safety Governor",
  pluralDisplayName: "Safety Governors",
  description: "Governor entity that enforces forecourt safety rules and regulatory constraints across transactions.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    enforcementLevel: str(),
    lastEnforcementTimestamp: ts(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeAssessedBy = defineLink({
  apiName: "intakeAssessedBy",
  one: {
    object: objFuelSaleIntake,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkIntakeDispensedVia = defineLink({
  apiName: "intakeDispensedVia",
  one: {
    object: objFuelSaleIntake,
    metadata: {
      apiName: "dispenseRecords",
      displayName: "dispenseRecords",
      pluralDisplayName: "dispenseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispenseRecord,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkDispenseSettledBy = defineLink({
  apiName: "dispenseSettledBy",
  one: {
    object: objDispenseRecord,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaleSettlement,
    metadata: {
      apiName: "dispenseRecord",
      displayName: "dispenseRecord",
      pluralDisplayName: "dispenseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispenseId",
});

export const linkOperatorManagesIntake = defineLink({
  apiName: "operatorManagesIntake",
  one: {
    object: objForecourtOperator,
    metadata: {
      apiName: "intakes",
      displayName: "intakes",
      pluralDisplayName: "intakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuelSaleIntake,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkGovernorEnforcesAssessment = defineLink({
  apiName: "governorEnforcesAssessment",
  one: {
    object: objSafetyGovernor,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionRecordFuelSaleIntake = defineCreateObjectAction({
  objectType: objFuelSaleIntake,
  apiName: "record-fuel-sale-intake",
  displayName: "Record Fuel Sale Intake",
  description: "Creates a new fuel sale intake record capturing the customer's fuel request and fuel type.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    fuelType: reqStr(),
    requestedVolumeLitres: reqDbl(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Performs a per-jurisdiction legal-metrology, fire-safety, and vapor-recovery assessment for a forecourt transaction.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    metrologyCompliant: reqBool(),
    fireSafetyScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogFuelDispense = defineCreateObjectAction({
  objectType: objDispenseRecord,
  apiName: "log-fuel-dispense",
  displayName: "Log Fuel Dispense",
  description: "Records the metered volume and price calculation for fuel dispensed through the pump.",
  status: "active",
  parameterConfiguration: {
    dispenseId: reqStr(),
    meteredVolumeLitres: reqDbl(),
    unitPricePerLitre: reqDbl(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSaleSettlement = defineCreateObjectAction({
  objectType: objSaleSettlement,
  apiName: "finalize-sale-settlement",
  displayName: "Finalize Sale Settlement",
  description: "Finalizes the retail sale settlement including payment processing and receipt issuance.",
  status: "active",
  parameterConfiguration: {
    settlementId: reqStr(),
    paymentMethod: reqStr(),
    settlementAmount: reqDbl(),
    settlementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterForecourtOperator = defineCreateObjectAction({
  objectType: objForecourtOperator,
  apiName: "register-forecourt-operator",
  displayName: "Register Forecourt Operator",
  description: "Registers a new community operator entity with regulatory license information.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceSafetyGovernorRule = defineCreateObjectAction({
  objectType: objSafetyGovernor,
  apiName: "enforce-safety-governor-rule",
  displayName: "Enforce Safety Governor Rule",
  description: "Applies a safety enforcement rule through the governor, checking regulatory compliance constraints.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    enforcementLevel: reqStr(),
    lastEnforcementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
