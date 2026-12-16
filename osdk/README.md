<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-inkan — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-inkan-v1`
- **Display Name**: Inkan Seal Impression Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `inkanSealTypesettingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `inkanSealTypesettingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SealKind` (PK: `entityId`) — A registered seal impression type (e.g. round-vertical, round-corporate, square-1) with its geometric constraints and intended use.
- `BlueprintRecord` (PK: `entityId`) — A registered blueprint entry linking a domain to its ISIC classification and seal-typesetting metadata.
- `ImpressionSpec` (PK: `entityId`) — A concrete impression specification combining a seal kind with text, dimensions, colour, and rendering parameters.
- `SealGeometry` (PK: `entityId`) — Computed geometric parameters for a seal impression, including cell grid, arc paths, and text placement coordinates.
- `SvgArtifact` (PK: `entityId`) — A rendered SVG artifact produced from an impression specification, ready for download or embedding.
- `SealTestSuite` (PK: `entityId`) — A registered test suite covering geometry, SVG rendering, and fact validation for the seal engine.
