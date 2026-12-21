import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { DestinyVault } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT, ONE_ALPH, stringToHex, ZERO_ADDRESS } from '@alephium/web3';

const deployVault: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const result = await deployer.deployContract(DestinyVault, {
    initialFields: {
      proxyFeeContract: '',
      creatorAddress: ZERO_ADDRESS,
      baseTokenId: '',
      bullTokenId: '',
      bullTokenTotalSupply: BigInt(0),
      bearTokenId: '',
      bearTokenTotalSupply: BigInt(0),
      thresholdPrice: BigInt(0),
      startTime: BigInt(0), // timestamp in milliseconds
      deadline: BigInt(0), // timestamp in milliseconds
      oracle: '',
      feed: stringToHex('ALPH/USD'),
      minDevFeeNum: BigInt(0), // out of 1_000_000, minimum 0
      creatorFeeNum: BigInt(0), // out of 1_000_000, minimum 0
      splitFactorNum: BigInt(0), // out of 1_000_000, minimum 0
      minRequiredBalance: BigInt(0),
      eventTracker: BigInt(0),
      isInitialized: false,
      bullReserveIn: BigInt(0), // amount of base coins inside vault which count towards bull
      bearReserveIn: BigInt(0), // amount of base coins inside vault which count towards bear
      bullBalance: BigInt(0), // amount of bull coins inside vault
      bearBalance: BigInt(0), // amount of bear coins inside vault
      accumulatedDevFee: BigInt(0), // initialized to 0, tracks amount of base coins for devs
      accumulatedCreatorFee: BigInt(0), // initialized to 0, tracks amount of base coins for creator
      snapshotTaken: false, // initialized to false
      aboveThreshold: false // initialized to false
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Destiny contract id: ' + result.contractInstance.contractId);
  console.log('Destiny contract address: ' + result.contractInstance.address);
};

export default deployVault;
