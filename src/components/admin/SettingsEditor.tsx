import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  useToast,
  Textarea,
  Text,
} from '@chakra-ui/react';

interface Settings {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  contactPhone?: string;
  footerText?: string;
  copyrightText?: string;
  logo?: string;
  favicon?: string;
}

export default function SettingsEditor() {
  const [data, setData] = useState<Settings>({
    siteName: '',
    siteDescription: '',
    contactEmail: '',
    contactPhone: '',
    footerText: '',
    copyrightText: '',
    logo: '',
    favicon: '',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/content/settings');
      if (res.ok) {
        const settingsData = await res.json();
        setData(settingsData);
      }
    } catch (error) {
      toast({
        title: 'Error al cargar configuración',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/content/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast({
          title: 'Configuración guardada exitosamente',
          status: 'success',
          duration: 3000,
        });
      } else {
        throw new Error('Error al guardar');
      }
    } catch (error) {
      toast({
        title: 'Error al guardar configuración',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Text>Cargando configuración...</Text>;

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <VStack spacing={6} align="stretch">
        <Heading size="md">Configuración General</Heading>

        <FormControl isRequired>
          <FormLabel>Nombre del Sitio</FormLabel>
          <Input
            value={data.siteName}
            onChange={(e) => setData({ ...data, siteName: e.target.value })}
            placeholder="Florencia Lopez Portfolio"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Descripción del Sitio</FormLabel>
          <Textarea
            value={data.siteDescription}
            onChange={(e) => setData({ ...data, siteDescription: e.target.value })}
            placeholder="UI/UX Designer Portfolio"
            rows={2}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Email de Contacto</FormLabel>
          <Input
            type="email"
            value={data.contactEmail}
            onChange={(e) => setData({ ...data, contactEmail: e.target.value })}
            placeholder="contact@example.com"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Teléfono de Contacto</FormLabel>
          <Input
            value={data.contactPhone || ''}
            onChange={(e) => setData({ ...data, contactPhone: e.target.value })}
            placeholder="+54 11 1234-5678"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Texto del Footer</FormLabel>
          <Textarea
            value={data.footerText || ''}
            onChange={(e) => setData({ ...data, footerText: e.target.value })}
            placeholder="Texto que aparece en el footer..."
            rows={3}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Texto de Copyright</FormLabel>
          <Input
            value={data.copyrightText || ''}
            onChange={(e) => setData({ ...data, copyrightText: e.target.value })}
            placeholder="© 2024 Florencia Lopez. All rights reserved."
          />
        </FormControl>

        <FormControl>
          <FormLabel>Logo (URL o path)</FormLabel>
          <Input
            value={data.logo || ''}
            onChange={(e) => setData({ ...data, logo: e.target.value })}
            placeholder="/images/logo.svg"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Favicon (URL o path)</FormLabel>
          <Input
            value={data.favicon || ''}
            onChange={(e) => setData({ ...data, favicon: e.target.value })}
            placeholder="/favicon.ico"
          />
        </FormControl>

        <Button
          type="submit"
          colorScheme="purple"
          isLoading={saving}
          loadingText="Guardando..."
          size="lg"
        >
          Guardar Configuración
        </Button>
      </VStack>
    </Box>
  );
}
