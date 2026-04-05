export type AlgorithmType = 'binary-search' | 'linear-search' | 'bubble-sort' | 'merge-sort';

export type RootStackParamList = {
  Home: undefined;
  Visualizer: {
    algorithm: AlgorithmType;
  };
};
