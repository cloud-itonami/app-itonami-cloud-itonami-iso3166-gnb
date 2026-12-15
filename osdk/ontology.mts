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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-gnb under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market Entry Entity",
  pluralDisplayName: "Market Entry Entitys",
  description: "A business entity seeking market entry or public-procurement qualification in Guinea-Bissau under the OHADA Uniform Act on General Commercial Law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommercialRegistrationRecord = defineObject({
  apiName: "CommercialRegistrationRecord",
  displayName: "Commercial Registration Record",
  pluralDisplayName: "Commercial Registration Records",
  description: "An OHADA commercial-registration artefact filed via the Centro de Formalização de Empresas (CFE) for a Guinea-Bissau entity.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    cfeReference: str(),
    ohadaArticle: str(),
    filedAt: ts(),
    isVerified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "A single compliance check executed by the market-entry compliance Governor for a Guinea-Bissau entity (six checks total, adapted from the AGO reference).",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    result: str(),
    executedAt: ts(),
    isBlocking: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable entry in the audit ledger recording a state transition or compliance decision.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventName: str(),
    payloadHash: str(),
    appendedAt: ts(),
    isImmutable: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A named phase in the market-entry StateGraph pipeline (langgraph-clj) for a Guinea-Bissau entity.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    enteredAt: ts(),
    isTerminal: bool(),
    orderIndex: int(),
    entityId: str(),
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
  description: "A legal statute or regulatory provision from Guinea-Bissau law or OHADA uniform acts that governs a compliance check.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    sourceDocument: str(),
    articleNumber: str(),
    effectiveFrom: ts(),
    isCurrentlyInForce: bool(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasRegistration = defineLink({
  apiName: "entityHasRegistration",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommercialRegistrationRecord,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityUndergoesCheck = defineLink({
  apiName: "entityUndergoesCheck",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "checkedEntity",
      displayName: "checkedEntity",
      pluralDisplayName: "checkedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckCitesProvision = defineLink({
  apiName: "checkCitesProvision",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "citedProvisions",
      displayName: "citedProvisions",
      pluralDisplayName: "citedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "citedByChecks",
      displayName: "citedByChecks",
      pluralDisplayName: "citedByChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkEntityTransitionsPhase = defineLink({
  apiName: "entityTransitionsPhase",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "phaseHistory",
      displayName: "phaseHistory",
      pluralDisplayName: "phaseHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "currentPhaseEntity",
      displayName: "currentPhaseEntity",
      pluralDisplayName: "currentPhaseEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGeneratesLedgerEntry = defineLink({
  apiName: "phaseGeneratesLedgerEntry",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "originatingPhase",
      displayName: "originatingPhase",
      pluralDisplayName: "originatingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market Entry Entity",
  description: "Create a new market-entry entity record for a Guinea-Bissau business seeking compliance qualification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "execute-governor-check",
  displayName: "Execute Governor Check",
  description: "Run a single governor compliance check against a market-entry entity and record the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    result: reqStr(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a market-entry entity to the next phase in the langgraph-clj StateGraph pipeline.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the append-only audit ledger recording a compliance event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventName: reqStr(),
    payloadHash: reqStr(),
    appendedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCommercialRegistration = defineCreateObjectAction({
  objectType: objCommercialRegistrationRecord,
  apiName: "verify-commercial-registration",
  displayName: "Verify Commercial Registration",
  description: "Mark a commercial registration record as independently verified against the Conservatória do Registo Comercial.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    cfeReference: reqStr(),
    ohadaArticle: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
