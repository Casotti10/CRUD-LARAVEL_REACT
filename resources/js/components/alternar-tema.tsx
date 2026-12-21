import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';

// Botão que troca entre tema claro e escuro.
// O hook useAppearance (do kit) aplica a classe "dark" no <html> e salva a escolha
// no navegador (localStorage + cookie), então ela continua valendo depois do F5.
export default function AlternarTema() {
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const temaEscuro = resolvedAppearance === 'dark';

    function alternar() {
        if (temaEscuro) {
            updateAppearance('light');
        } else {
            updateAppearance('dark');
        }
    }

    const texto = temaEscuro ? 'Usar tema claro' : 'Usar tema escuro';

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={alternar}
            aria-label={texto}
            title={texto}
        >
            {temaEscuro ? <Sun /> : <Moon />}
        </Button>
    );
}
