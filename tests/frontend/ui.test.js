import { render, screen } from '@testing-library/react';
import App from '../../frontend/public/js/main.js'; // Adjust the import based on your actual component structure

describe('UI Tests', () => {
    test('renders upload page', () => {
        render(<App />);
        const linkElement = screen.getByText(/upload video/i);
        expect(linkElement).toBeInTheDocument();
    });

    test('renders video page', () => {
        render(<App />);
        const linkElement = screen.getByText(/video title/i); // Replace with actual video title
        expect(linkElement).toBeInTheDocument();
    });

    test('renders account page', () => {
        render(<App />);
        const linkElement = screen.getByText(/my videos/i);
        expect(linkElement).toBeInTheDocument();
    });

    test('renders like button', () => {
        render(<App />);
        const buttonElement = screen.getByRole('button', { name: /like/i });
        expect(buttonElement).toBeInTheDocument();
    });

    test('renders comment section', () => {
        render(<App />);
        const commentElement = screen.getByPlaceholderText(/add a comment/i);
        expect(commentElement).toBeInTheDocument();
    });
});