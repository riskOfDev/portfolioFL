import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  HStack,
  Heading,
  useToast,
  Divider,
  IconButton,
  Text,
  Textarea,
} from '@chakra-ui/react';
import { DeleteIcon, AddIcon } from '@chakra-ui/icons';

interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

interface HeroData {
  greeting: string;
  title: string;
  subtitle?: string;
  description?: string;
  socialLinks: SocialLink[];
  cvUrl?: string;
}

export default function HeroEditor() {
  const [data, setData] = useState<HeroData>({
    greeting: 'Hello',
    title: 'Designer',
    subtitle: '',
    description: '',
    socialLinks: [],
    cvUrl: '',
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
      const res = await fetch('/api/content/hero');
      if (res.ok) {
        const heroData = await res.json();
        setData(heroData);
      }
    } catch (error) {
      toast({
        title: 'Error al cargar datos',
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
      const res = await fetch('/api/content/hero', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast({
          title: 'Guardado exitosamente',
          status: 'success',
          duration: 3000,
        });
      } else {
        throw new Error('Error al guardar');
      }
    } catch (error) {
      toast({
        title: 'Error al guardar',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  const addSocialLink = () => {
    setData({
      ...data,
      socialLinks: [...data.socialLinks, { platform: '', url: '', icon: '' }],
    });
  };

  const removeSocialLink = (index: number) => {
    setData({
      ...data,
      socialLinks: data.socialLinks.filter((_, i) => i !== index),
    });
  };

  const updateSocialLink = (index: number, field: keyof SocialLink, value: string) => {
    const newLinks = [...data.socialLinks];
    newLinks[index] = { ...newLinks[index], [field]: value };
    setData({ ...data, socialLinks: newLinks });
  };

  if (loading) return <Text>Cargando...</Text>;

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <VStack spacing={6} align="stretch">
        <Heading size="md">Sección Hero</Heading>

        <FormControl isRequired>
          <FormLabel>Saludo</FormLabel>
          <Input
            value={data.greeting}
            onChange={(e) => setData({ ...data, greeting: e.target.value })}
            placeholder="Hello"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Título Principal</FormLabel>
          <Input
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            placeholder="Designer"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Subtítulo</FormLabel>
          <Input
            value={data.subtitle || ''}
            onChange={(e) => setData({ ...data, subtitle: e.target.value })}
            placeholder="UI/UX Designer"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Descripción</FormLabel>
          <Textarea
            value={data.description || ''}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            placeholder="Descripción breve..."
            rows={3}
          />
        </FormControl>

        <FormControl>
          <FormLabel>URL del CV</FormLabel>
          <Input
            value={data.cvUrl || ''}
            onChange={(e) => setData({ ...data, cvUrl: e.target.value })}
            placeholder="/cv/resume.pdf"
          />
        </FormControl>

        <Divider />

        <Box>
          <HStack justify="space-between" mb={4}>
            <Heading size="sm">Redes Sociales</Heading>
            <Button
              leftIcon={<AddIcon />}
              size="sm"
              colorScheme="purple"
              onClick={addSocialLink}
            >
              Agregar Red Social
            </Button>
          </HStack>

          <VStack spacing={4} align="stretch">
            {data.socialLinks.map((link, index) => (
              <Box key={index} p={4} borderWidth={1} borderRadius="md">
                <HStack spacing={3} align="flex-start">
                  <VStack flex={1} spacing={3} align="stretch">
                    <FormControl isRequired>
                      <FormLabel fontSize="sm">Plataforma</FormLabel>
                      <Input
                        value={link.platform}
                        onChange={(e) =>
                          updateSocialLink(index, 'platform', e.target.value)
                        }
                        placeholder="LinkedIn, Instagram, Behance..."
                        size="sm"
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel fontSize="sm">URL</FormLabel>
                      <Input
                        value={link.url}
                        onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                        placeholder="https://..."
                        size="sm"
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm">Icono (opcional)</FormLabel>
                      <Input
                        value={link.icon || ''}
                        onChange={(e) => updateSocialLink(index, 'icon', e.target.value)}
                        placeholder="path/to/icon.svg"
                        size="sm"
                      />
                    </FormControl>
                  </VStack>

                  <IconButton
                    aria-label="Eliminar"
                    icon={<DeleteIcon />}
                    colorScheme="red"
                    variant="ghost"
                    onClick={() => removeSocialLink(index)}
                    mt={6}
                  />
                </HStack>
              </Box>
            ))}
          </VStack>
        </Box>

        <Button
          type="submit"
          colorScheme="purple"
          isLoading={saving}
          loadingText="Guardando..."
          size="lg"
        >
          Guardar Cambios
        </Button>
      </VStack>
    </Box>
  );
}
