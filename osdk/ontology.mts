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
  description: "Common governed interface for cloud-itonami/app-itonami-inkan under ADR-2608130100 and ADR-0093.",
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

export const objSealKind = defineObject({
  apiName: "SealKind",
  displayName: "Inkan Kind",
  pluralDisplayName: "Inkan Kinds",
  description: "A registered seal impression type (e.g. round-vertical, round-corporate, square-1) with its geometric classification and intended use case.",
  primaryKeyPropertyApiName: "kindId",
  titlePropertyApiName: "kindId",
  implementsInterfaces: interfaceMapping,
  properties: {
    kindId: str(),
    displayName: str(),
    shapeClass: str(),
    hasDoubleBorder: bool(),
    columnCount: int(),
    intendedUse: str(),
    blueprintId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpressionSpec = defineObject({
  apiName: "ImpressionSpec",
  displayName: "Impression Specification",
  pluralDisplayName: "Impression Specifications",
  description: "A concrete typesetting specification combining a seal kind with text, dimensions, color, and rendering parameters.",
  primaryKeyPropertyApiName: "specId",
  titlePropertyApiName: "specId",
  implementsInterfaces: interfaceMapping,
  properties: {
    specId: str(),
    primaryText: str(),
    innerText: str(),
    dateValue: str(),
    sizeMm: dbl(),
    colorHex: str(),
    borderMm: dbl(),
    kindId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSealGeometry = defineObject({
  apiName: "SealGeometry",
  displayName: "Seal Geometry",
  pluralDisplayName: "Seal Geometrys",
  description: "Computed geometric data for a seal impression, produced by the inkan.geometry module independent of any renderer.",
  primaryKeyPropertyApiName: "geometryId",
  titlePropertyApiName: "geometryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    geometryId: str(),
    outerRadiusMm: dbl(),
    innerRadiusMm: dbl(),
    cellCount: int(),
    cellWidthMm: dbl(),
    cellHeightMm: dbl(),
    textPositions: str(),
    specId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvgArtifact = defineObject({
  apiName: "SvgArtifact",
  displayName: "SVG Output Artifact",
  pluralDisplayName: "SVG Output Artifacts",
  description: "A rendered SVG document produced by the inkan.svg module from an impression specification and its geometry.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    svgContent: str(),
    widthPx: int(),
    heightPx: int(),
    renderedAt: ts(),
    rendererVersion: str(),
    geometryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSealTestSuite = defineObject({
  apiName: "SealTestSuite",
  displayName: "Seal Test Suite",
  pluralDisplayName: "Seal Test Suites",
  description: "A kotoba.test-compatible test suite covering geometry, SVG output, and fact validation for seal typesetting.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    testCount: int(),
    passCount: int(),
    failCount: int(),
    lastRunAt: ts(),
    specId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  description: "A blueprint.edn record classifying the inkan domain within the itonami-lib registry using ISIC Rev.5 codes.",
  primaryKeyPropertyApiName: "blueprintId",
  titlePropertyApiName: "blueprintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blueprintId: str(),
    blueprintName: str(),
    isicCode: str(),
    domainTag: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkKindToSpec = defineLink({
  apiName: "kindToSpec",
  one: {
    object: objSealKind,
    metadata: {
      apiName: "specifications",
      displayName: "specifications",
      pluralDisplayName: "specifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImpressionSpec,
    metadata: {
      apiName: "kind",
      displayName: "kind",
      pluralDisplayName: "kind",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "kindId",
});

export const linkSpecToGeometry = defineLink({
  apiName: "specToGeometry",
  one: {
    object: objImpressionSpec,
    metadata: {
      apiName: "geometries",
      displayName: "geometries",
      pluralDisplayName: "geometries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealGeometry,
    metadata: {
      apiName: "spec",
      displayName: "spec",
      pluralDisplayName: "spec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const linkGeometryToArtifact = defineLink({
  apiName: "geometryToArtifact",
  one: {
    object: objSealGeometry,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvgArtifact,
    metadata: {
      apiName: "geometry",
      displayName: "geometry",
      pluralDisplayName: "geometry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "geometryId",
});

export const linkSpecToTestSuite = defineLink({
  apiName: "specToTestSuite",
  one: {
    object: objImpressionSpec,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealTestSuite,
    metadata: {
      apiName: "spec",
      displayName: "spec",
      pluralDisplayName: "spec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const linkBlueprintToKind = defineLink({
  apiName: "blueprintToKind",
  one: {
    object: objBlueprintRecord,
    metadata: {
      apiName: "registeredKinds",
      displayName: "registeredKinds",
      pluralDisplayName: "registeredKinds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealKind,
    metadata: {
      apiName: "blueprint",
      displayName: "blueprint",
      pluralDisplayName: "blueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blueprintId",
});

export const actionRegisterSealKind = defineCreateObjectAction({
  objectType: objSealKind,
  apiName: "register-seal-kind",
  displayName: "Register Seal Kind",
  description: "Register a new seal impression kind with its shape class, border configuration, and intended use case.",
  status: "active",
  parameterConfiguration: {
    kindId: reqStr(),
    displayName: reqStr(),
    shapeClass: reqStr(),
    hasDoubleBorder: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateImpressionSpec = defineCreateObjectAction({
  objectType: objImpressionSpec,
  apiName: "create-impression-spec",
  displayName: "Create Impression Specification",
  description: "Create a new impression specification by selecting a seal kind and providing text, dimensions, and rendering parameters.",
  status: "active",
  parameterConfiguration: {
    specId: reqStr(),
    primaryText: reqStr(),
    innerText: reqStr(),
    dateValue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeSealGeometry = defineCreateObjectAction({
  objectType: objSealGeometry,
  apiName: "compute-seal-geometry",
  displayName: "Compute Seal Geometry",
  description: "Trigger geometry computation for an impression specification, producing cell layout and text positions.",
  status: "active",
  parameterConfiguration: {
    geometryId: reqStr(),
    outerRadiusMm: reqDbl(),
    innerRadiusMm: reqDbl(),
    cellCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderSvgArtifact = defineCreateObjectAction({
  objectType: objSvgArtifact,
  apiName: "render-svg-artifact",
  displayName: "Render SVG Artifact",
  description: "Render a seal impression specification into an SVG document using the computed geometry.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    svgContent: reqStr(),
    widthPx: reqInt(),
    heightPx: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTestSuite = defineCreateObjectAction({
  objectType: objSealTestSuite,
  apiName: "run-test-suite",
  displayName: "Run Test Suite",
  description: "Execute a kotoba.test suite against the current geometry and SVG modules, updating pass/fail counts.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintRecord,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Register or update a blueprint.edn record with ISIC Rev.5 classification for the itonami-lib registry.",
  status: "active",
  parameterConfiguration: {
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicCode: reqStr(),
    domainTag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
