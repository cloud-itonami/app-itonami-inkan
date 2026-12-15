export const REPO_FULL_NAME = "cloud-itonami/app-itonami-inkan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-inkan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.inkansealtypesetting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiInkan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Inkan Seal Impression Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Japanese seal impression (inkan) typesetting, covering seal kinds, impression rendering, dimensional specs, and SVG output artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/inkan-seal-typesetting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SealKind": "kindId",
  "ImpressionSpec": "specId",
  "SealGeometry": "geometryId",
  "SvgArtifact": "artifactId",
  "SealTestSuite": "suiteId",
  "BlueprintRecord": "blueprintId"
} as const;
export const ACTION_BINDINGS = {
  "register-seal-kind": {
    "objectType": "SealKind",
    "primaryKey": "kindId"
  },
  "create-impression-spec": {
    "objectType": "ImpressionSpec",
    "primaryKey": "specId"
  },
  "compute-seal-geometry": {
    "objectType": "SealGeometry",
    "primaryKey": "geometryId"
  },
  "render-svg-artifact": {
    "objectType": "SvgArtifact",
    "primaryKey": "artifactId"
  },
  "run-test-suite": {
    "objectType": "SealTestSuite",
    "primaryKey": "suiteId"
  },
  "register-blueprint": {
    "objectType": "BlueprintRecord",
    "primaryKey": "blueprintId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
