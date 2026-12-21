import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { DestinyFactory } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT, ONE_ALPH } from '@alephium/web3';

// This deploy function will be called by cli deployment tool automatically
// Note that deployment scripts should prefixed with numbers (starting from 0)
const deployFactory: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const destinyVault = deployer.getDeployContractResult('DestinyVault');
  const token = deployer.getDeployContractResult('Token');
  const proxyFee = deployer.getDeployContractResult('ProxyFee');
  const dummyOracle = deployer.getDeployContractResult('DummyOracle');
  const result = await deployer.deployContract(DestinyFactory, {
    initialFields: {
      destinyVaultTemplateId: destinyVault.contractInstance.contractId,
      tokenTemplateId: token.contractInstance.contractId,
      proxyFeeContract: proxyFee.contractInstance.contractId,
      oracle: dummyOracle.contractInstance.contractId, // testnet oracle: vKdWgyqtQZzAV7eoMXxQCkyiNtceViGZheXC1iHbKFDZ
      selfOwner: '1BpJTa92FsXhrbC2i4iBBmESjaZvYCrke5zGZdfbMw2Ve',
      fee: ONE_ALPH,
      active: true,
      minDevFeeNum: BigInt(100_000),
      splitFactorNum: BigInt(1_000_000),
      minValueDivisor: BigInt(1),
      eventTracker: BigInt(0)
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Destiny Factory contract id: ' + result.contractInstance.contractId);
  console.log('Destiny Factory contract address: ' + result.contractInstance.address);
};

export default deployFactory;
