import { createElement } from 'lwc';
import HieuTruongResumeLWC from 'c/hieuTruongResumeLWC';

describe('c-hieu-truong-resume-l-w-c', () => {

    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders the resume component', () => {
        const element = createElement(
            'c-hieu-truong-resume-l-w-c',
            { is: HieuTruongResumeLWC }
        );

        document.body.appendChild(element);

        expect(element).not.toBeNull();
    });

    it('displays the correct name', () => {
        const element = createElement(
            'c-hieu-truong-resume-l-w-c',
            { is: HieuTruongResumeLWC }
        );

        document.body.appendChild(element);

        const heading = element.shadowRoot.querySelector('h1');

        expect(heading.textContent).toBe('Hieu Truong');
    });

    it('displays three career statistics', () => {
        const element = createElement(
            'c-hieu-truong-resume-l-w-c',
            { is: HieuTruongResumeLWC }
        );

        document.body.appendChild(element);

        const stats =
            element.shadowRoot.querySelectorAll('.stat-card');

        expect(stats.length).toBe(3);
    });

    it('displays eight professional experience sections', () => {
        const element = createElement(
            'c-hieu-truong-resume-l-w-c',
            { is: HieuTruongResumeLWC }
        );

        document.body.appendChild(element);

        const sections = element.shadowRoot.querySelectorAll(
            'lightning-accordion-section'
        );

        expect(sections.length).toBe(8);
    });
});