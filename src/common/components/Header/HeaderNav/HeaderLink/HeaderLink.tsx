import type { ReactNode } from 'react';
import { NavLink as RouterLink } from 'react-router';
import { NavLink } from '@mantine/core';
import styles from './HeaderLink.module.css';

type HeaderLinkProps = {
    to: string;
    label: string;
    icon: ReactNode;
    onClick?: () => void;
};

export function HeaderLink({ to, label, icon, onClick }: HeaderLinkProps) {
    return (
        <NavLink
            w='auto'
            variant='subtle'
            classNames={{ root: styles.root, body: styles.body }}
            component={RouterLink}
            to={to}
            label={label}
            leftSection={icon}
            onClick={onClick}
        />
    );
}
