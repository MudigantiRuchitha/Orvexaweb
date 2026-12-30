import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import { CLASS_CURRICULA, PROGRAMME_OVERVIEW } from '../data/syllabus';
import { PROJECTS } from '../data/projects';
import HomePage from '../pages/HomePage';
import AssessmentPage from '../pages/AssessmentPage';
import InteractiveQuizGame from '../demos/class7/InteractiveQuizGame';
import PromptEngineeringLab from '../demos/class8/PromptEngineeringLab';
import StudentMarksCalculator from '../demos/class9/StudentMarksCalculator';

describe('Orvexa Syllabus & Project Data', () => {
  it('contains all 12 two-week modules (24 weeks) for Classes 7, 8, and 9', () => {
    expect(CLASS_CURRICULA[7].modules).toHaveLength(12);
    expect(CLASS_CURRICULA[8].modules).toHaveLength(12);
    expect(CLASS_CURRICULA[9].modules).toHaveLength(12);
  });

  it('has assessment components summing to 100 marks', () => {
    const total = PROGRAMME_OVERVIEW.assessmentFramework.reduce((a, c) => a + c.maxMarks, 0);
    expect(total).toBe(100);
  });

  it('includes all 13 interactive projects across Classes 7, 8, and 9', () => {
    expect(PROJECTS).toHaveLength(13);
    expect(PROJECTS.filter((p) => p.classLevel === 7)).toHaveLength(4);
    expect(PROJECTS.filter((p) => p.classLevel === 8)).toHaveLength(4);
    expect(PROJECTS.filter((p) => p.classLevel === 9)).toHaveLength(5);
  });
});

describe('Interactive UI & Demo Components', () => {
  it('renders HomePage with programme title and key stats', () => {
    render(
      <AppProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </AppProvider>
    );
    expect(screen.getByText('Preparing Students for an AI-Powered Future')).toBeInTheDocument();
    expect(screen.getByText('Classes 7, 8 & 9')).toBeInTheDocument();
    expect(screen.getByText('13 Interactive Projects')).toBeInTheDocument();
  });

  it('calculates total assessment marks on AssessmentPage', () => {
    render(
      <AppProvider>
        <MemoryRouter>
          <AssessmentPage />
        </MemoryRouter>
      </AppProvider>
    );
    expect(screen.getAllByText(/88/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Outstanding Achievement').length).toBeGreaterThan(0);
  });

  it('scores answers and shows explanations in InteractiveQuizGame', () => {
    render(<InteractiveQuizGame />);
    const monitorBtn = screen.getByRole('button', { name: /Monitor/i });
    fireEvent.click(monitorBtn);
    expect(screen.getByText(/Explanation:/i)).toBeInTheDocument();
    expect(screen.getByText(/Score: 1 \/ 6/i)).toBeInTheDocument();
  });

  it('evaluates prompt quality in PromptEngineeringLab', () => {
    render(<PromptEngineeringLab />);
    expect(screen.getByText('100 / 100')).toBeInTheDocument();
    expect(screen.getByText(/Generated Improved Prompt/i)).toBeInTheDocument();
  });

  it('computes student marks and generates Python code in StudentMarksCalculator', () => {
    render(<StudentMarksCalculator />);
    expect(screen.getByText('337/400')).toBeInTheDocument();
    expect(screen.getByText('84.25%')).toBeInTheDocument();
    expect(screen.getByText('PASS')).toBeInTheDocument();
  });
});
