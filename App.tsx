import { Federated } from '@callstack/repack/client';
import React, { Suspense } from 'react';
import { ActivityIndicator } from 'react-native';

const Todo = React.lazy(() => Federated.importModule('todo', './App'));

function App() {
  return (
    <Suspense fallback={<ActivityIndicator size="large" color="#0000ff" />}>
      <Todo />
    </Suspense>
  );
}

export default App;
