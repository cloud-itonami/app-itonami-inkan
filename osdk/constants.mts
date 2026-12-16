export const REPO_FULL_NAME = "cloud-itonami/app-itonami-inkan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-inkan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.inkansealtypesetting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiInkan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Inkan Seal Impression Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the inkan seal-impression typesetting engine, governing seal kinds, blueprints, impression specifications, geometry, SVG artifacts, and test suites." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "inkanSealTypesettingToRepositoryAnchor",
    "fromObject": "SealKind",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "inkanSealTypesettingToCanonicalParent",
    "fromObject": "SealKind",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/inkan-seal-typesetting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SealKind": "entityId",
  "BlueprintRecord": "entityId",
  "ImpressionSpec": "entityId",
  "SealGeometry": "entityId",
  "SvgArtifact": "entityId",
  "SealTestSuite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-seal-kind": {
    "objectType": "SealKind",
    "primaryKey": "entityId"
  },
  "register-blueprint": {
    "objectType": "BlueprintRecord",
    "primaryKey": "entityId"
  },
  "create-impression-spec": {
    "objectType": "ImpressionSpec",
    "primaryKey": "entityId"
  },
  "compute-seal-geometry": {
    "objectType": "SealGeometry",
    "primaryKey": "entityId"
  },
  "render-svg-artifact": {
    "objectType": "SvgArtifact",
    "primaryKey": "entityId"
  },
  "run-test-suite": {
    "objectType": "SealTestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
