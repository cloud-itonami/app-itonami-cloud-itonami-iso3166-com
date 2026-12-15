export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-com" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.comorosmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Com" as const;
export const ONTOLOGY_DISPLAY_NAME = "Comoros Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance and procurement registration in the Union of the Comoros, covering ANPI company formation, RCCM commercial registry, ARMP procurement gates," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/comoros-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BaitaiKisha": "entityId",
  "RccmRecord": "rccmId",
  "ArmpProcurementGate": "gateId",
  "DncmpOversightCase": "caseId",
  "EprocurementSubmission": "submissionId",
  "StatuteProvision": "provisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-baitai-kisha": {
    "objectType": "BaitaiKisha",
    "primaryKey": "entityId"
  },
  "issue-rccm-record": {
    "objectType": "RccmRecord",
    "primaryKey": "rccmId"
  },
  "enforce-armp-gate": {
    "objectType": "ArmpProcurementGate",
    "primaryKey": "gateId"
  },
  "open-dncmp-oversight": {
    "objectType": "DncmpOversightCase",
    "primaryKey": "caseId"
  },
  "file-e-procurement-submission": {
    "objectType": "EprocurementSubmission",
    "primaryKey": "submissionId"
  },
  "amend-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
