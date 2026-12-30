import { TypeAnimation } from 'react-type-animation';

const TypingEffect = () => {
  return (
    <TypeAnimation
      sequence={[
        '"The child who listens prospers."',
        2600,
        '',
        '"Official Digital Gateway to Iwoland & the Royal Institution."',
        2600,
        '',
      ]}
      speed={65}
      deletionSpeed={65}
      repeat={Infinity}
      className="kingdom-motto"
    />
  );
};

export default TypingEffect;
