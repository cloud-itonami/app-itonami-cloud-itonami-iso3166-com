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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-com under ADR-2608130100 and ADR-0093.",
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

export const objBaitaiKisha = defineObject({
  apiName: "BaitaiKisha",
  displayName: "Baitai Kisha (Company Entity)",
  pluralDisplayName: "Baitai Kisha (Company Entity)s",
  description: "A legal entity registered with ANPI (Agence Nationale pour la Promotion des Investissements) as the guichet unique for company creation in the Comoros.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationDate: ts(),
    capitalAmount: dbl(),
    isForeignOwned: bool(),
    sectorCode: str(),
    rccmId: str(),
    gateId: str(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRccmRecord = defineObject({
  apiName: "RccmRecord",
  displayName: "RCCM Record (Commercial Registry)",
  pluralDisplayName: "RCCM Record (Commercial Registry)s",
  description: "A commercial and company registry record issued by the Tribunal de Commerce under directly-applicable OHADA Uniform Acts.",
  primaryKeyPropertyApiName: "rccmId",
  titlePropertyApiName: "rccmId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rccmId: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    tribunalJurisdiction: str(),
    isActive: bool(),
    ohadaActReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArmpProcurementGate = defineObject({
  apiName: "ArmpProcurementGate",
  displayName: "ARMP Procurement Gate",
  pluralDisplayName: "ARMP Procurement Gates",
  description: "A procurement compliance gate managed by the Autorité de Régulation des Marchés Publics (ARMP) under the Code des Marchés Publics 2022, including exclusion and prescription mechani",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    legalBasis: str(),
    decisionDate: ts(),
    isEnforced: bool(),
    reviewDeadline: ts(),
    submissionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDncmpOversightCase = defineObject({
  apiName: "DncmpOversightCase",
  displayName: "DNCMP Oversight Case",
  pluralDisplayName: "DNCMP Oversight Cases",
  description: "An oversight or audit case opened by the Direction Nationale de Contrôle des Marchés Publics (DNCMP) for compliance monitoring.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    openedDate: ts(),
    severityLevel: int(),
    findingsSummary: str(),
    isResolved: bool(),
    resolutionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEprocurementSubmission = defineObject({
  apiName: "EprocurementSubmission",
  displayName: "E-Procurement Submission",
  pluralDisplayName: "E-Procurement Submissions",
  description: "A tender or procurement submission filed through the Comores Marchés Publics e-procurement system (décret n°23-080/PR du 15 août 2023).",
  primaryKeyPropertyApiName: "submissionId",
  titlePropertyApiName: "submissionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    submissionId: str(),
    tenderReference: str(),
    submittedAt: ts(),
    bidAmount: dbl(),
    isEligible: bool(),
    decreeReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A codified legal provision from Comorian public procurement law (Loi n°22-011/AU, Code des Marchés Publics 2022) used as a governance rule source.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    articleNumber: str(),
    lawReference: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    amendmentReference: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRccmIssuedFor = defineLink({
  apiName: "rccmIssuedFor",
  one: {
    object: objRccmRecord,
    metadata: {
      apiName: "rccmRecords",
      displayName: "rccmRecords",
      pluralDisplayName: "rccmRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaitaiKisha,
    metadata: {
      apiName: "companyEntity",
      displayName: "companyEntity",
      pluralDisplayName: "companyEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "rccmId",
});

export const linkProcurementGateAppliesTo = defineLink({
  apiName: "procurementGateAppliesTo",
  one: {
    object: objArmpProcurementGate,
    metadata: {
      apiName: "appliedGates",
      displayName: "appliedGates",
      pluralDisplayName: "appliedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaitaiKisha,
    metadata: {
      apiName: "companyEntityRef2",
      displayName: "companyEntityRef2",
      pluralDisplayName: "companyEntityRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkOversightCaseCovers = defineLink({
  apiName: "oversightCaseCovers",
  one: {
    object: objDncmpOversightCase,
    metadata: {
      apiName: "oversightCases",
      displayName: "oversightCases",
      pluralDisplayName: "oversightCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaitaiKisha,
    metadata: {
      apiName: "companyEntityRef3",
      displayName: "companyEntityRef3",
      pluralDisplayName: "companyEntityRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkSubmissionSubjectTo = defineLink({
  apiName: "submissionSubjectTo",
  one: {
    object: objEprocurementSubmission,
    metadata: {
      apiName: "subjectGates",
      displayName: "subjectGates",
      pluralDisplayName: "subjectGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArmpProcurementGate,
    metadata: {
      apiName: "procurementGate",
      displayName: "procurementGate",
      pluralDisplayName: "procurementGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "submissionId",
});

export const linkGateGroundedBy = defineLink({
  apiName: "gateGroundedBy",
  one: {
    object: objArmpProcurementGate,
    metadata: {
      apiName: "groundingProvisions",
      displayName: "groundingProvisions",
      pluralDisplayName: "groundingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "statuteProvision",
      displayName: "statuteProvision",
      pluralDisplayName: "statuteProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const actionRegisterBaitaiKisha = defineCreateObjectAction({
  objectType: objBaitaiKisha,
  apiName: "register-baitai-kisha",
  displayName: "Register Baitai Kisha",
  description: "Create a new company entity record in the ANPI registration system, validating sector code and capital requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    capitalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRccmRecord = defineCreateObjectAction({
  objectType: objRccmRecord,
  apiName: "issue-rccm-record",
  displayName: "Issue RCCM Record",
  description: "Issue or renew a commercial registry record through the Tribunal de Commerce, verifying OHADA compliance.",
  status: "active",
  parameterConfiguration: {
    rccmId: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    tribunalJurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceArmpGate = defineCreateObjectAction({
  objectType: objArmpProcurementGate,
  apiName: "enforce-armp-gate",
  displayName: "Enforce ARMP Procurement Gate",
  description: "Activate or deactivate a procurement exclusion or prescription gate under the Code des Marchés Publics 2022.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    legalBasis: reqStr(),
    decisionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenDncmpOversight = defineCreateObjectAction({
  objectType: objDncmpOversightCase,
  apiName: "open-dncmp-oversight",
  displayName: "Open DNCMP Oversight Case",
  description: "Open a new compliance oversight case by the Direction Nationale de Contrôle des Marchés Publics.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    openedDate: reqTs(),
    severityLevel: reqInt(),
    findingsSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileEProcurementSubmission = defineCreateObjectAction({
  objectType: objEprocurementSubmission,
  apiName: "file-e-procurement-submission",
  displayName: "File E-Procurement Submission",
  description: "Submit a tender bid through the Comores Marchés Publics e-procurement system, triggering eligibility verification.",
  status: "active",
  parameterConfiguration: {
    submissionId: reqStr(),
    tenderReference: reqStr(),
    submittedAt: reqTs(),
    bidAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAmendStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "amend-statute-provision",
  displayName: "Amend Statute Provision",
  description: "Mark a statute provision as amended and link to the amending legislation reference.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    articleNumber: reqStr(),
    lawReference: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
