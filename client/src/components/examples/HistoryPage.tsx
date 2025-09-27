import HistoryPage from '../HistoryPage';

export default function HistoryPageExample() {
  const handleBack = () => {
    console.log('Back clicked');
  };

  const handleViewEntry = (entry: any) => {
    console.log('View entry clicked:', entry);
  };

  return <HistoryPage onBack={handleBack} onViewEntry={handleViewEntry} />;
}