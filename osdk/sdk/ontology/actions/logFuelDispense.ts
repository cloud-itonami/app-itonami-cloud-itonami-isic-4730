import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFuelDispense {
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
      nullable: false;
      type: 'string';
    };
    dispenseTimestamp: {
      displayName: 'DispenseTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    meteredVolumeLitres: {
      displayName: 'MeteredVolumeLitres';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pumpId: {
      displayName: 'PumpId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unitPricePerLitre: {
      displayName: 'UnitPricePerLitre';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records the metered volume and price calculation for fuel dispensed through the pump.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispenseId: ActionParam.PrimitiveType<'string'>;

    readonly dispenseTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly meteredVolumeLitres: ActionParam.PrimitiveType<'double'>;

    readonly pumpId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly unitPricePerLitre: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the metered volume and price calculation for fuel dispensed through the pump.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFuelDispense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFuelDispense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the metered volume and price calculation for fuel dispensed through the pump.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispenseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispenseTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"double">} meteredVolumeLitres
 * @param {ActionParam.PrimitiveType<"string">} [pumpId]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"double">} unitPricePerLitre
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logFuelDispense extends ActionDefinition<logFuelDispense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFuelDispense';
    description: 'Records the metered volume and price calculation for fuel dispensed through the pump.';
    displayName: 'Log Fuel Dispense';
    modifiedEntities: {
      DispenseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logFuelDispense.ParamsDefinition;
    rid: 'ri.action.log-fuel-dispense';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-fuel-dispense';

    signatures: logFuelDispense.Signatures;
  };
  apiName: 'logFuelDispense';
  type: 'action';
  unsanitizedApiName: 'log-fuel-dispense';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFuelDispense: logFuelDispense = {
  apiName: 'logFuelDispense',
  type: 'action',
  unsanitizedApiName: 'log-fuel-dispense',
  osdkMetadata: $osdkMetadata,
};
