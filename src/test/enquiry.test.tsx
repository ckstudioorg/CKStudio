import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Form from '../components/contact/EnquiryForm';
import { enquiry } from '../content/contact';

const EnquiryForm = ({ need }: { need?: string }) => <MemoryRouter><Form need={need} /></MemoryRouter>;
const fill = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe('project enquiry form', () => {
    const realKey = enquiry.accessKey;
    afterEach(() => { enquiry.accessKey = realKey; vi.unstubAllGlobals(); });

    it('asks for a name and phone number before sending', () => {
        render(<EnquiryForm />);
        fireEvent.click(screen.getByRole('button', { name: enquiry.send }));
        expect(screen.getByText(enquiry.errors.name)).toBeInTheDocument();
        expect(screen.getByText(enquiry.errors.phone)).toBeInTheDocument();
    });

    it('sends the enquiry and thanks the visitor', async () => {
        enquiry.accessKey = 'test-key';
        const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
        vi.stubGlobal('fetch', fetchMock);
        render(<EnquiryForm />);
        fill(/your name/i, 'Ravi Kumar');
        fill(/phone/i, '+91 98765 43210');
        fireEvent.click(screen.getByLabelText('Ad film'));
        fireEvent.click(screen.getByRole('button', { name: enquiry.send }));
        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Ravi'));
        const body = JSON.parse(fetchMock.mock.calls[0][1].body);
        expect(body).toMatchObject({ access_key: 'test-key', Name: 'Ravi Kumar', Services: 'Ad film' });
        // The email also says where the enquiry came from
        expect(body['Sent from page']).toBe('/');
        expect(body['First page opened']).toBe('/');
        expect(body['Came from']).toMatch(/Not known/);
    });

    it('puts everything typed into the WhatsApp message instead, if the visitor prefers', () => {
        render(<EnquiryForm need="AI ad film" />);
        fill(/your name/i, 'Ravi Kumar');
        fill(/phone/i, '9876543210');
        fill(/tell us more/i, 'A 30-second ad for our new saree collection');
        const link = screen.getByRole('link', { name: enquiry.whatsapp });
        link.addEventListener('click', (e) => e.preventDefault());
        fireEvent.click(link);
        const message = decodeURIComponent(link.getAttribute('href')!);
        expect(message).toContain('Name: Ravi Kumar');
        expect(message).toContain('Services: AI ad film');
        expect(message).toContain('new saree collection');
        // Choices nobody changed are left out
        expect(message).not.toContain('Budget');
    });

    it('ticks the service of the page it is on', () => {
        render(<EnquiryForm need="VFX & CG" />);
        expect(screen.getByLabelText('VFX & CG')).toBeChecked();
        expect(screen.getByLabelText('Ad film')).not.toBeChecked();
    });

    it('shows a friendly message if sending fails', async () => {
        enquiry.accessKey = 'test-key';
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
        render(<EnquiryForm />);
        fill(/your name/i, 'Ravi');
        fill(/phone/i, '9876543210');
        fireEvent.click(screen.getByRole('button', { name: enquiry.send }));
        expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't be sent/);
    });
});
