import GuidedQuestions from '../GuidedQuestions';

export default function GuidedQuestionsExample() {
  const symptoms = ['Fever', 'Headache', 'Cough']; // todo: remove mock functionality

  const handleBack = () => {
    console.log('Back clicked');
  };

  const handleSubmit = (data: any) => {
    console.log('Submit clicked with data:', data);
  };

  return (
    <GuidedQuestions 
      symptoms={symptoms} 
      onBack={handleBack} 
      onSubmit={handleSubmit} 
    />
  );
}