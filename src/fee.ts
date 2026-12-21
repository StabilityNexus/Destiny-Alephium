import {
  contractIdFromAddress,
  DUST_AMOUNT,
  ExecuteScriptResult,
  NetworkId,
  NodeProvider,
  SignerProvider,
  web3
} from '@alephium/web3';
import { Fee, FeeInstance } from './contracts/fee';
import { loadDeployments } from "./deploys";
import {
  WithdrawFee,
} from './scripts';

export class FeeDapp {
  private readonly feeContractAddress: string;
  private readonly feeContractId: string;
  private readonly feeInstance: FeeInstance;
  private readonly signer: SignerProvider;

  constructor(network: NetworkId, signer: SignerProvider, nodeProvider: NodeProvider) {
    const deployments = loadDeployments(network);
    const address = deployments.contracts.Fee!.contractInstance.address;
    this.signer = signer;
    this.feeContractAddress = address;
    this.feeContractId = Buffer.from(contractIdFromAddress(address)).toString('hex');
    this.feeInstance = Fee.at(address);

    web3.setCurrentNodeProvider(nodeProvider);
  }

  public async withdrawFee(tokenId: string, amount: bigint): Promise<ExecuteScriptResult> {
    return await WithdrawFee.execute(this.signer, {
      initialFields: {
        feeContract: this.feeContractAddress,
        tokenId,
        amount
      },
      attoAlphAmount: DUST_AMOUNT + DUST_AMOUNT
    });
  }

  public async getBrunoAddress(): Promise<string> {
    const res = await this.feeInstance.view.getBrunoAddress();
    return res.returns;
  }

  public async getPhoenixAddress(): Promise<string> {
    const res = await this.feeInstance.view.getPhoenixAddress();
    return res.returns;
  }
}
