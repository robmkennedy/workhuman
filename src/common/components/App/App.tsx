import { Outlet } from 'react-router';
import { AppShell, Burger, Group } from '@mantine/core';
import { Header } from '@common/components/Header/Header';
import { Navbar } from '@common/components/Navbar/Navbar';
import { useDisclosure } from '@mantine/hooks';

export function App() {
    const [opened, { toggle }] = useDisclosure();

    return (
        <AppShell
            padding='xl'
            header={{ height: 70 }}
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { desktop: true, mobile: !opened } }}>
            <AppShell.Header>
                <Group h='100%' px='xl'>
                    <Header />
                    <Burger opened={opened} onClick={toggle} hiddenFrom='sm' size='sm' />
                </Group>
            </AppShell.Header>

            <AppShell.Navbar p='md'>
                <Navbar onClick={toggle} />
            </AppShell.Navbar>

            <AppShell.Main>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    );
}
