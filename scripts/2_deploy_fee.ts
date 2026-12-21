import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { Fee } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT } from '@alephium/web3';

// This deploy function will be called by cli deployment tool automatically
// Note that deployment scripts should prefixed with numbers (starting from 0)
const deployFee: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const result = await deployer.deployContract(Fee, {
    initialFields: {
      brunoAddress: '17prq9fGAwanFoaJHqPFFQt6YERVb3ajzgkcqYDamaV8d',
      phoenixAddress: '1BpJTa92FsXhrbC2i4iBBmESjaZvYCrke5zGZdfbMw2Ve'
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Fee contract id: ' + result.contractInstance.contractId);
  console.log('Fee contract address: ' + result.contractInstance.address);
};

export default deployFee;
