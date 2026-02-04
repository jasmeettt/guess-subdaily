// import { navigateTo } from '@devvit/web/client';
// import { useCounter } from '../hooks/useCounter';

export const App = () => {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Guess the Subreddit</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>
        Daily Reddit Puzzle
      </p>

      <div style={{ background: '#f6f7f8', padding: 12, borderRadius: 8, marginBottom: 12 }}>
        <h3>Post Title</h3>
        <p>AITA for refusing to attend my ███████'s wedding?</p>
      </div>

      <div style={{ background: '#f6f7f8', padding: 12, borderRadius: 8 }}>
        <h3>Top Comments</h3>
        <ul>
          <li>NTA, this feels like a boundary issue.</li>
          <li>I think we are missing ███████ context.</li>
        </ul>
      </div>

      <form style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <input
          placeholder="Enter subreddit (e.g. r/AmITheAsshole)"
          style={{ flex: 1, padding: 8 }}
        />
        <button style={{ padding: '8px 12px' }}>Submit</button>
      </form>
    </div>
  );
};

// export const App = () => {
//   return (
//     <div
//       style={{
//         background: 'red',
//         color: 'white',
//         height: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         fontSize: 24,
//       }}
//     >
//       APP IS RENDERING
//     </div>
//   );
// };
