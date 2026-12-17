import { HumProvider, useHum } from './store';
import { Auth, Main } from './screens';

export default function App() {
  return (
    <HumProvider>
      <Root />
    </HumProvider>
  );
}

function Root() {
  const { state } = useHum();
  if (state.stage !== 'app') return <Auth />;
  return <Main />;
}
