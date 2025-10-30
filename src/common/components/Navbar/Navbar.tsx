import { HeaderLink } from '@common/components/Header/HeaderNav/HeaderLink/HeaderLink';
import { aboutIcon, challengeIcon } from '@assets/images/icons';
import { useTranslation } from 'react-i18next';

type NavbarProps = {
    onClick?: () => void;
};

export function Navbar({ onClick }: NavbarProps) {
    const { t } = useTranslation();

    return (
        <>
            <HeaderLink to={'challenge'} icon={challengeIcon} label={t('app.header.nav.challenge')} onClick={onClick} />
            <HeaderLink to={'about'} icon={aboutIcon} label={t('app.header.nav.about')} onClick={onClick} />
        </>
    );
}
