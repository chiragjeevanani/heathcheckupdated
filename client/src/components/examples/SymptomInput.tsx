import SymptomInput from '../SymptomInput';

export default function SymptomInputExample() {
  const handleBack = () => {
    console.log('Back clicked');
  };

  const handleNext = (symptoms: string[]) => {
    console.log('Next clicked with symptoms:', symptoms);
  };

  return <SymptomInput onBack={handleBack} onNext={handleNext} />;
}