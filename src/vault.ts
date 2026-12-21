import {
  ALPH_TOKEN_ID,
  contractIdFromAddress,
  DUST_AMOUNT,
  ExecuteScriptResult,
  NodeProvider,
  SignerProvider,
  web3
} from '@alephium/web3';
import { DestinyVault, DestinyVaultInstance } from './contracts/vault';
import {
  BurnBear,
  BurnBull,
  Initialize,
  MintBear,
  MintBull, Redeem, Snapshot
} from './scripts';


export class DestinyVaultDapp {
  private readonly destinyVaultContractAddress: string;
  private readonly destinyVaultContractId: string;
  private readonly destinyVaultInstance: DestinyVaultInstance;
  private readonly signer: SignerProvider;

  constructor(address: string, signer: SignerProvider, nodeProvider: NodeProvider) {
    this.signer = signer;
    this.destinyVaultContractAddress = address
    this.destinyVaultContractId = Buffer.from(contractIdFromAddress(address)).toString('hex');
    this.destinyVaultInstance = DestinyVault.at(address);

    web3.setCurrentNodeProvider(nodeProvider);
  }

  public async initialize(): Promise<ExecuteScriptResult> {
    return await Initialize.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async mintBull(amountBullTokensToMint: bigint, baseTokenApprovalAmount: bigint, interfaceFee: bigint = BigInt(0)): Promise<ExecuteScriptResult> {
    const id = await this.getbaseTokenId();
    return await MintBull.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
        amountBullTokensToMint,
        baseTokenApprovalAmount,
        interfaceFee,
      },
      attoAlphAmount: id === ALPH_TOKEN_ID ? baseTokenApprovalAmount : DUST_AMOUNT + DUST_AMOUNT,
      tokens: id === ALPH_TOKEN_ID ? [] : [{id, amount: baseTokenApprovalAmount}]
    });
  }

  public async mintBear(amountBearTokensToMint: bigint, baseTokenApprovalAmount: bigint, interfaceFee: bigint = BigInt(0)): Promise<ExecuteScriptResult> {
    const id = await this.getbaseTokenId();
    return await MintBear.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
        amountBearTokensToMint,
        baseTokenApprovalAmount,
        interfaceFee,
      },
      attoAlphAmount: id === ALPH_TOKEN_ID ? baseTokenApprovalAmount : DUST_AMOUNT + DUST_AMOUNT,
      tokens: id === ALPH_TOKEN_ID ? [] : [{id, amount: baseTokenApprovalAmount}]
    });
  }

  public async burnBull(amountBullTokensToBurn: bigint, interfaceFee: bigint = BigInt(0)): Promise<ExecuteScriptResult> {
    const id = await this.getbullTokenId();
    return await BurnBull.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
        amountBullTokensToBurn,
        interfaceFee,
      },
      attoAlphAmount: DUST_AMOUNT,
      tokens: [{id, amount: amountBullTokensToBurn }]
    });
  }

  public async burnBear(amountBearTokensToBurn: bigint, interfaceFee: bigint = BigInt(0)): Promise<ExecuteScriptResult> {
    const id = await this.getbearTokenId();
    return await BurnBear.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
        amountBearTokensToBurn,
        interfaceFee,
      },
      attoAlphAmount: DUST_AMOUNT,
      tokens: [{id, amount: amountBearTokensToBurn }]
    });
  }

  public async snapshot(): Promise<ExecuteScriptResult> {
    return await Snapshot.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async redeem(amountCoinsToBurn: bigint, interfaceFee: bigint = BigInt(0)): Promise<ExecuteScriptResult> {
    let id;
    const isAboveThreshold = await this.isAboveThreshold();
    if(isAboveThreshold) {
      id = await this.getbullTokenId();
    } else {
      id = await this.getbearTokenId();
    }
    return await Redeem.execute(this.signer, {
      initialFields: {
        vault: this.destinyVaultContractAddress,
        amountCoinsToBurn,
        interfaceFee,
      },
      attoAlphAmount: DUST_AMOUNT,
      tokens: [{id, amount: amountCoinsToBurn }]
    });
  }

  public async getAccumulatedDevFee(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getAccumulatedDevFee()
    return res.returns
  }

  public async getProxyFeeContract(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getProxyFeeContract()
    return res.returns
  }

  public async getCreatorAddress(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getCreatorAddress()
    return res.returns
  }

  public async getbaseTokenId(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getbaseTokenId()
    return res.returns
  }

  public async getbullTokenId(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getbullTokenId()
    return res.returns
  }

  public async getbearTokenId(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getbearTokenId()
    return res.returns
  }

  public async getBullTokenTotalSupply(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBullTokenTotalSupply()
    return res.returns
  }

  public async getBearTokenTotalSupply(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBearTokenTotalSupply()
    return res.returns
  }

  public async getThresholdPrice(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getThresholdPrice()
    return res.returns
  }

  public async getStartTime(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getStartTime()
    return res.returns
  }

  public async getDeadline(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getDeadline()
    return res.returns
  }

  public async getOracle(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getOracle()
    return res.returns
  }

  public async getFeed(): Promise<string> {
    const res = await this.destinyVaultInstance.view.getFeed()
    return res.returns
  }

  public async getCreatorFeeNum(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getCreatorFeeNum()
    return res.returns
  }

  public async getMinDevFeeNum(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getMinDevFeeNum()
    return res.returns
  }

  public async getSplitFactorNum(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getSplitFactorNum()
    return res.returns
  }

  public async getDevFeeNum(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getDevFeeNum()
    return res.returns
  }

  public async getIsInitialized(): Promise<boolean> {
    const res = await this.destinyVaultInstance.view.getIsInitialized()
    return res.returns
  }

  public async getBullReserveIn(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBullReserveIn()
    return res.returns
  }

  public async getBearReserveIn(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBearReserveIn()
    return res.returns
  }

  public async getMinRequiredBalance(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getMinRequiredBalance()
    return res.returns
  }

  public async getBullBalance(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBullBalance()
    return res.returns
  }

  public async getBearBalance(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBearBalance()
    return res.returns
  }

  public async isSnapshotTaken(): Promise<boolean> {
    const res = await this.destinyVaultInstance.view.isSnapshotTaken()
    return res.returns
  }

  public async isAboveThreshold(): Promise<boolean> {
    const res = await this.destinyVaultInstance.view.isAboveThreshold()
    return res.returns
  }

  public async getFeeDenom(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getFeeDenom()
    return res.returns
  }

  public async getBullCirculatingSupply(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBullCirculatingSupply()
    return res.returns
  }

  public async getBearCirculatingSupply(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getBearCirculatingSupply()
    return res.returns
  }

  public async getMappedFeeFromTime(timestamp: number): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getMappedFeeFromTime({
      args: {
        time: BigInt(timestamp)
      }
    })
    return res.returns
  }

  public async getMappedFee(): Promise<bigint> {
    const res = await this.destinyVaultInstance.view.getMappedFee()
    return res.returns
  }

}
