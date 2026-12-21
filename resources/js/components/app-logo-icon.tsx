import type { SVGAttributes } from 'react';

// Logo do mysql-gestor: uma caixa vista de cima (3 faces com tons diferentes)
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <polygon points="20,3 36,11 20,19 4,11" />
            <polygon points="4,13 19,20.5 19,37 4,29.5" opacity="0.75" />
            <polygon points="36,13 36,29.5 21,37 21,20.5" opacity="0.5" />
        </svg>
    );
}
