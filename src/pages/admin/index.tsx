import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Heading,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Button,
  HStack,
  useToast,
  Spinner,
  Center,
} from '@chakra-ui/react';
import HeroEditor from '@/components/admin/HeroEditor';
import ProjectsEditor from '@/components/admin/ProjectsEditor';
import CareerEditor from '@/components/admin/CareerEditor';
import PhrasesEditor from '@/components/admin/PhrasesEditor';
import SettingsEditor from '@/components/admin/SettingsEditor';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const toast = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        router.push('/admin/login');
      }
    } catch (error) {
      router.push('/admin/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      toast({
        title: 'Sesión cerrada',
        status: 'success',
        duration: 2000,
      });
      router.push('/admin/login');
    } catch (error) {
      toast({
        title: 'Error al cerrar sesión',
        status: 'error',
        duration: 3000,
      });
    }
  };

  if (loading) {
    return (
      <Center h="100vh">
        <Spinner size="xl" color="purple.500" />
      </Center>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50" py={8}>
      <Container maxW="container.xl">
        <HStack justify="space-between" mb={8}>
          <Box>
            <Heading size="lg" color="purple.600">
              Dashboard Admin
            </Heading>
            <Box mt={2} color="gray.600">
              Bienvenida, {user?.name}
            </Box>
          </Box>
          <HStack>
            <Button
              variant="outline"
              colorScheme="purple"
              onClick={() => window.open('/', '_blank')}
            >
              Ver Sitio
            </Button>
            <Button colorScheme="red" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </HStack>
        </HStack>

        <Box bg="white" borderRadius="lg" boxShadow="md" p={6}>
          <Tabs colorScheme="purple" variant="enclosed">
            <TabList>
              <Tab>Hero & Social</Tab>
              <Tab>Proyectos</Tab>
              <Tab>Experiencia</Tab>
              <Tab>Frases</Tab>
              <Tab>Configuración</Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <HeroEditor />
              </TabPanel>

              <TabPanel>
                <ProjectsEditor />
              </TabPanel>

              <TabPanel>
                <CareerEditor />
              </TabPanel>

              <TabPanel>
                <PhrasesEditor />
              </TabPanel>

              <TabPanel>
                <SettingsEditor />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Container>
    </Box>
  );
}
