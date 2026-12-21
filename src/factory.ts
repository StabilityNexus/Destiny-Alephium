import {
  contractIdFromAddress,
  DUST_AMOUNT,
  ExecuteScriptResult,
  MINIMAL_CONTRACT_DEPOSIT,
  NetworkId,
  NodeProvider,
  SignerProvider,
  stringToHex,
  web3
} from '@alephium/web3';
import { DestinyFactory, DestinyFactoryInstance } from './contracts/factory';
import { loadDeployments } from "./deploys";
import {
  ChangeActive,
  ChangeFee,
  ChangeMinDevFeeNum,
  ChangeMinValueDivisor,
  ChangeOracle,
  ChangeOwner,
  ChangeSplitFactorNum,
  ChangeVault,
  CreateContract
} from './scripts';


export class DestinyFactoryDapp {
  private readonly destinyFactoryContractAddress: string;
  private readonly destinyFactoryContractId: string;
  private readonly destinyFactoryInstance: DestinyFactoryInstance;
  private readonly signer: SignerProvider;

  constructor(network: NetworkId, signer: SignerProvider, nodeProvider: NodeProvider) {
    const deployments = loadDeployments(network);
    const address = deployments.contracts.DestinyFactory!.contractInstance.address;
    this.signer = signer;
    this.destinyFactoryContractAddress = address
    this.destinyFactoryContractId = Buffer.from(contractIdFromAddress(address)).toString('hex');
    this.destinyFactoryInstance = DestinyFactory.at(address);

    web3.setCurrentNodeProvider(nodeProvider);
  }

  public async createContract(baseTokenId: string, bullTokenSymbol: string, bullTokenName: string, bearTokenSymbol: string, bearTokenName: string, thresholdPrice: bigint, startTime: bigint, deadline: bigint, creatorFeeNum: bigint, feed: string): Promise<ExecuteScriptResult> {
    const fee = await this.getFee();
    return await CreateContract.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        baseTokenId,
        bullTokenSymbol: stringToHex(bullTokenSymbol),
        bullTokenName: stringToHex(bullTokenName),
        bearTokenSymbol: stringToHex(bearTokenSymbol),
        bearTokenName: stringToHex(bearTokenName),
        thresholdPrice,
        startTime,
        deadline,
        creatorFeeNum,
        feed: stringToHex(feed),
        interfaceFee: BigInt(0)
      },
      attoAlphAmount: MINIMAL_CONTRACT_DEPOSIT + MINIMAL_CONTRACT_DEPOSIT + MINIMAL_CONTRACT_DEPOSIT + fee,
      tokens: []
    });
  }

  public async changeActive(isActive: boolean): Promise<ExecuteScriptResult> {
    return await ChangeActive.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        isActive
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeVault(newTemplateId: string): Promise<ExecuteScriptResult> {
    return await ChangeVault.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newTemplateId
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeMinDevFeeNum(newNum: bigint): Promise<ExecuteScriptResult> {
    return await ChangeMinDevFeeNum.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newNum
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeSplitFactorNum(newNum: bigint): Promise<ExecuteScriptResult> {
    return await ChangeSplitFactorNum.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newNum
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeFee(newFee: bigint): Promise<ExecuteScriptResult> {
    return await ChangeFee.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newFee
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeMinValueDivisor(newMinValueDivisor: bigint): Promise<ExecuteScriptResult> {
    return await ChangeMinValueDivisor.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newMinValueDivisor
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeOracle(newOracle: string): Promise<ExecuteScriptResult> {
    return await ChangeOracle.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newOracle
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeOwner(newOwner: string): Promise<ExecuteScriptResult> {
    return await ChangeOwner.execute(this.signer, {
      initialFields: {
        factory: this.destinyFactoryContractAddress,
        newOwner
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async getOracle(): Promise<string> {
    const res = await this.destinyFactoryInstance.view.getOracle()
    return res.returns
  }

  public async getProxyFeeContract(): Promise<string> {
    const res = await this.destinyFactoryInstance.view.getProxyFeeContract()
    return res.returns
  }

  public async getDestinyVaultTemplateId(): Promise<string> {
    const res = await this.destinyFactoryInstance.view.getDestinyVaultTemplateId()
    return res.returns
  }

  public async getMinDevFeeNum(): Promise<bigint> {
    const res = await this.destinyFactoryInstance.view.getMinDevFeeNum()
    return res.returns
  }

  public async getSplitFactorNum(): Promise<bigint> {
    const res = await this.destinyFactoryInstance.view.getSplitFactorNum()
    return res.returns
  }

  public async getFee(): Promise<bigint> {
    const res = await this.destinyFactoryInstance.view.getFee()
    return res.returns
  }

  public async getMinValueDivisor(): Promise<bigint> {
    const res = await this.destinyFactoryInstance.view.getMinValueDivisor()
    return res.returns
  }

  public async getIsActive(): Promise<boolean> {
    const res = await this.destinyFactoryInstance.view.getActive()
    return res.returns
  }

  public async getFeeDenom(): Promise<bigint> {
    const res = await this.destinyFactoryInstance.view.getFeeDenom()
    return res.returns
  }

}
