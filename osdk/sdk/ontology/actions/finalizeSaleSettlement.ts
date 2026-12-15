import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeSaleSettlement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispenseId: {
      displayName: 'DispenseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptIssued: {
      displayName: 'ReceiptIssued';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementAmount: {
      displayName: 'SettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementTimestamp: {
      displayName: 'SettlementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Finalizes the retail sale settlement including payment processing and receipt issuance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispenseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paymentMethod: ActionParam.PrimitiveType<'string'>;

    readonly receiptIssued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly settlementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes the retail sale settlement including payment processing and receipt issuance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeSaleSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeSaleSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes the retail sale settlement including payment processing and receipt issuance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispenseId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} paymentMethod
 * @param {ActionParam.PrimitiveType<"boolean">} [receiptIssued]
 * @param {ActionParam.PrimitiveType<"double">} settlementAmount
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeSaleSettlement extends ActionDefinition<finalizeSaleSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeSaleSettlement';
    description: 'Finalizes the retail sale settlement including payment processing and receipt issuance.';
    displayName: 'Finalize Sale Settlement';
    modifiedEntities: {
      SaleSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeSaleSettlement.ParamsDefinition;
    rid: 'ri.action.finalize-sale-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-sale-settlement';

    signatures: finalizeSaleSettlement.Signatures;
  };
  apiName: 'finalizeSaleSettlement';
  type: 'action';
  unsanitizedApiName: 'finalize-sale-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeSaleSettlement: finalizeSaleSettlement = {
  apiName: 'finalizeSaleSettlement',
  type: 'action',
  unsanitizedApiName: 'finalize-sale-settlement',
  osdkMetadata: $osdkMetadata,
};
