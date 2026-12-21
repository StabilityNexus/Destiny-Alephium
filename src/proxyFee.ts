import {
  contractIdFromAddress,
  DUST_AMOUNT,
  ExecuteScriptResult,
  NetworkId,
  NodeProvider,
  SignerProvider,
  stringToHex,
  web3
} from '@alephium/web3';
import { ProxyFee, ProxyFeeInstance } from './contracts/proxyFee';
import { loadDeployments } from "./deploys";
import {
  ChangeFeeContract,
  ChangeProxyFeeOwner1,
  ChangeProxyFeeOwner2,
  UpdateProxyFeePermissions,
  WithdrawProxyFee
} from './scripts';

export class ProxyFeeDapp {
  private readonly proxyFeeContractAddress: string;
  private readonly proxyFeeContractId: string;
  private readonly proxyFeeInstance: ProxyFeeInstance;
  private readonly signer: SignerProvider;

  constructor(network: NetworkId, signer: SignerProvider, nodeProvider: NodeProvider) {
    const deployments = loadDeployments(network);
    const address = deployments.contracts.ProxyFee!.contractInstance.address;
    this.signer = signer;
    this.proxyFeeContractAddress = address;
    this.proxyFeeContractId = Buffer.from(contractIdFromAddress(address)).toString('hex');
    this.proxyFeeInstance = ProxyFee.at(address);

    web3.setCurrentNodeProvider(nodeProvider);
  }

  public async withdrawFee(tokenId: string, amount: bigint): Promise<ExecuteScriptResult> {
    return await WithdrawProxyFee.execute(this.signer, {
      initialFields: {
        proxyFeeContract: this.proxyFeeContractAddress,
        tokenId,
        amount
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeFeeContract(newFeeContract: string): Promise<ExecuteScriptResult> {
    return await ChangeFeeContract.execute(this.signer, {
      initialFields: {
        proxyFeeContract: this.proxyFeeContractAddress,
        newFeeContract: stringToHex(newFeeContract)
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeOwner1(newOwner: string): Promise<ExecuteScriptResult> {
    return await ChangeProxyFeeOwner1.execute(this.signer, {
      initialFields: {
        proxyFeeContract: this.proxyFeeContractAddress,
        newOwner
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async changeOwner2(newOwner: string): Promise<ExecuteScriptResult> {
    return await ChangeProxyFeeOwner2.execute(this.signer, {
      initialFields: {
        proxyFeeContract: this.proxyFeeContractAddress,
        newOwner
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async updatePermissionCounter(): Promise<ExecuteScriptResult> {
    return await UpdateProxyFeePermissions.execute(this.signer, {
      initialFields: {
        proxyFeeContract: this.proxyFeeContractAddress
      },
      attoAlphAmount: DUST_AMOUNT
    });
  }

  public async getFeeContract(): Promise<string> {
    const res = await this.proxyFeeInstance.view.getFeeContract();
    return res.returns;
  }

  // public async getOwner1(): Promise<string> {
  //   const res = await this.proxyFeeInstance.view.getOwner1();
  //   return res.returns;
  // }

  // public async getOwner2(): Promise<string> {
  //   const res = await this.proxyFeeInstance.view.getOwner2();
  //   return res.returns;
  // }

  public async getPermissionCounter(): Promise<bigint> {
    const res = await this.proxyFeeInstance.view.getPermissionCounter();
    return res.returns;
  }

  public async getLastUpdater(): Promise<string> {
    const res = await this.proxyFeeInstance.view.getLastUpdater();
    return res.returns;
  }
}
