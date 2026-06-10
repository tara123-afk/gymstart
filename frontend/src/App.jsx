import React, { useState } from 'react';
import WelcomeScreen  from './screens/WelcomeScreen';
import SignupScreen   from './screens/SignupScreen';
import GoalScreen     from './screens/GoalScreen';
import DaysScreen     from './screens/DaysScreen';
import PlanScreen     from './screens/PlanScreen';
import ConfirmScreen  from './screens/ConfirmScreen';

const SCREENS = ['welcome', 'signup', 'goal', 'days', 'plan', 'confirm'];

const INITIAL_STATE = {
  user: null,   // { id, full_name, email }
  goal: '',
  days: 0,
};

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [state, setState] = useState(INITIAL_STATE);

  function merge(updates) {
    setState(s => ({ ...s, ...updates }));
  }

  function goTo(s) { setScreen(s); }

  function restart() {
    setState(INITIAL_STATE);
    setScreen('welcome');
  }

  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      {screen === 'welcome' && (
        <WelcomeScreen onNext={() => goTo('signup')} />
      )}
      {screen === 'signup' && (
        <SignupScreen
          onNext={({ user }) => { merge({ user }); goTo('goal'); }}
        />
      )}
      {screen === 'goal' && (
        <GoalScreen
          onNext={({ goal }) => { merge({ goal }); goTo('days'); }}
          onBack={() => goTo('signup')}
        />
      )}
      {screen === 'days' && (
        <DaysScreen
          onNext={({ days }) => { merge({ days }); goTo('plan'); }}
          onBack={() => goTo('goal')}
        />
      )}
      {screen === 'plan' && (
        <PlanScreen
          state={state}
          onNext={() => goTo('confirm')}
          onBack={() => goTo('days')}
        />
      )}
      {screen === 'confirm' && (
        <ConfirmScreen state={state} onRestart={restart} />
      )}
    </div>
  );
}
