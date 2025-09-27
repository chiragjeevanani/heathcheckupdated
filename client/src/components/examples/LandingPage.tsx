import LandingPage from '../LandingPage';

export default function LandingPageExample() {
  const handleEnterSymptoms = () => {
    console.log('Enter symptoms clicked');
  };

  return <LandingPage onEnterSymptoms={handleEnterSymptoms} />;
}