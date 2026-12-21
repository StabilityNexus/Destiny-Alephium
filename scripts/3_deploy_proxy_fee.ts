import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { ProxyFee } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT } from '@alephium/web3';

// This deploy function will be called by cli deployment tool automatically
// Note that deployment scripts should prefixed with numbers (starting from 0)
const deployProxyFee: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const fee = deployer.getDeployContractResult('Fee');
  const result = await deployer.deployContract(ProxyFee, {
    initialFields: {
      owner1: '17prq9fGAwanFoaJHqPFFQt6YERVb3ajzgkcqYDamaV8d',
      owner2: '1BpJTa92FsXhrbC2i4iBBmESjaZvYCrke5zGZdfbMw2Ve',
      feeContract: fee.contractInstance.contractId,
      permissionCounter: BigInt(0),
      lastUpdater: deployer.account.address,
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Proxy Fee contract id: ' + result.contractInstance.contractId);
  console.log('Proxy Fee contract address: ' + result.contractInstance.address);
};

export default deployProxyFee;
