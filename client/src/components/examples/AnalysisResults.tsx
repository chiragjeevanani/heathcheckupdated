import AnalysisResults from '../AnalysisResults';
import { AnalysisResult } from "@shared/schema";

export default function AnalysisResultsExample() {
  // todo: remove mock functionality
  const symptoms = ['Fever', 'Headache', 'Cough'];
  const duration = '3-7 days';
  const severity = 'moderate';
  const additionalSymptoms = ['Loss of taste or smell', 'Fatigue'];
  
  const mockAnalysis: AnalysisResult = {
    categories: [
      {
        name: 'Common Cold',
        confidence: 0.75,
        description: 'Symptoms commonly associated with viral upper respiratory infections.'
      },
      {
        name: 'Flu',
        confidence: 0.65,
        description: 'Influenza symptoms including fever, body aches, and respiratory issues.'
      },
      {
        name: 'Seasonal Allergy',
        confidence: 0.35,
        description: 'Allergic reactions to environmental factors like pollen or dust.'
      }
    ],
    redFlags: [
      'If fever exceeds 103°F (39.4°C), seek medical attention',
      'If breathing becomes difficult, contact emergency services'
    ],
    selfCareRecommendations: [
      'Get plenty of rest and sleep',
      'Stay hydrated with water and warm liquids',
      'Consider over-the-counter pain relievers as directed',
      'Use a humidifier or breathe steam from hot water'
    ],
    seekMedicalAttention: false
  };

  const handleBack = () => console.log('Back clicked');
  const handleNewAnalysis = () => console.log('New analysis clicked');
  const handleViewHistory = () => console.log('View history clicked');
  const handleConnectDoctor = () => console.log('Connect doctor clicked');

  return (
    <AnalysisResults
      symptoms={symptoms}
      duration={duration}
      severity={severity}
      additionalSymptoms={additionalSymptoms}
      analysis={mockAnalysis}
      onBack={handleBack}
      onNewAnalysis={handleNewAnalysis}
      onViewHistory={handleViewHistory}
      onConnectDoctor={handleConnectDoctor}
    />
  );
}