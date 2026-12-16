import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSealKind = defineObject({
  apiName: "SealKind",
  displayName: "Seal Kind",
  pluralDisplayName: "Seal Kinds",
  description: "A registered seal impression type (e.g. round-vertical, round-corporate, square-1) with its geometric constraints and intended use.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kindLabel: str(),
    displayNameJa: str(),
    intendedUse: str(),
    isDoubleRing: bool(),
    minSizeMm: dbl(),
    maxSizeMm: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  description: "A registered blueprint entry linking a domain to its ISIC classification and seal-typesetting metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpressionSpec = defineObject({
  apiName: "ImpressionSpec",
  displayName: "Impression Specification",
  pluralDisplayName: "Impression Specifications",
  description: "A concrete impression specification combining a seal kind with text, dimensions, colour, and rendering parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    primaryText: str(),
    innerText: str(),
    dateString: str(),
    sizeMm: dbl(),
    colorHex: str(),
    borderMm: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSealGeometry = defineObject({
  apiName: "SealGeometry",
  displayName: "Seal Geometry",
  pluralDisplayName: "Seal Geometrys",
  description: "Computed geometric parameters for a seal impression, including cell grid, arc paths, and text placement coordinates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellCount: int(),
    outerRadiusMm: dbl(),
    innerRadiusMm: dbl(),
    sideLengthMm: dbl(),
    textStartAngle: dbl(),
    textEndAngle: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvgArtifact = defineObject({
  apiName: "SvgArtifact",
  displayName: "SVG Artifact",
  pluralDisplayName: "SVG Artifacts",
  description: "A rendered SVG artifact produced from an impression specification, ready for download or embedding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    svgContent: str(),
    contentDigest: str(),
    renderedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSealTestSuite = defineObject({
  apiName: "SealTestSuite",
  displayName: "Seal Test Suite",
  pluralDisplayName: "Seal Test Suites",
  description: "A registered test suite covering geometry, SVG rendering, and fact validation for the seal engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passCount: int(),
    failCount: int(),
    lastRunAt: ts(),
    allPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSealKindHasImpressionSpec = defineLink({
  apiName: "sealKindHasImpressionSpec",
  one: {
    object: objSealKind,
    metadata: {
      apiName: "impressionSpecs",
      displayName: "impressionSpecs",
      pluralDisplayName: "impressionSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImpressionSpec,
    metadata: {
      apiName: "sealKind",
      displayName: "sealKind",
      pluralDisplayName: "sealKind",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImpressionSpecHasGeometry = defineLink({
  apiName: "impressionSpecHasGeometry",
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
      apiName: "impressionSpec",
      displayName: "impressionSpec",
      pluralDisplayName: "impressionSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImpressionSpecRendersSvg = defineLink({
  apiName: "impressionSpecRendersSvg",
  one: {
    object: objImpressionSpec,
    metadata: {
      apiName: "svgArtifacts",
      displayName: "svgArtifacts",
      pluralDisplayName: "svgArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvgArtifact,
    metadata: {
      apiName: "impressionSpec",
      displayName: "impressionSpec",
      pluralDisplayName: "impressionSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintRecordCoversSealKind = defineLink({
  apiName: "blueprintRecordCoversSealKind",
  one: {
    object: objBlueprintRecord,
    metadata: {
      apiName: "sealKinds",
      displayName: "sealKinds",
      pluralDisplayName: "sealKinds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealKind,
    metadata: {
      apiName: "blueprintRecord",
      displayName: "blueprintRecord",
      pluralDisplayName: "blueprintRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSealTestSuiteValidatesSvg = defineLink({
  apiName: "sealTestSuiteValidatesSvg",
  one: {
    object: objSealTestSuite,
    metadata: {
      apiName: "validatedArtifacts",
      displayName: "validatedArtifacts",
      pluralDisplayName: "validatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvgArtifact,
    metadata: {
      apiName: "sealTestSuite",
      displayName: "sealTestSuite",
      pluralDisplayName: "sealTestSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "inkanSealTypesettingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "inkanSealTypesettingGovernedRecords",
      displayName: "inkanSealTypesettingGovernedRecords",
      pluralDisplayName: "inkanSealTypesettingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealKind,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "inkanSealTypesettingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "inkanSealTypesettingDomainItems",
      displayName: "inkanSealTypesettingDomainItems",
      pluralDisplayName: "inkanSealTypesettingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealKind,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSealKind = defineCreateObjectAction({
  objectType: objSealKind,
  apiName: "register-seal-kind",
  displayName: "Register Seal Kind",
  description: "Register a new seal impression type with its geometric constraints, intended use, and size bounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kindLabel: reqStr(),
    displayNameJa: reqStr(),
    intendedUse: reqStr(),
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
  description: "Register a domain blueprint with ISIC Rev.5 classification and seal-typesetting metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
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
  description: "Create a new impression specification combining seal kind, text content, dimensions, and rendering parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    primaryText: reqStr(),
    innerText: reqStr(),
    dateString: reqStr(),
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
  description: "Compute geometric parameters (cell grid, arc paths, text placement) for a given impression specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellCount: reqInt(),
    outerRadiusMm: reqDbl(),
    innerRadiusMm: reqDbl(),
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
  description: "Render an impression specification into an SVG artifact with content digest for integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    svgContent: reqStr(),
    contentDigest: reqStr(),
    renderedAt: reqTs(),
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
  description: "Execute a seal test suite against geometry, SVG rendering, and fact validation, updating pass/fail counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
