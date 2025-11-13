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
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Textarea,
  Switch,
  NumberInput,
  NumberInputField,
  Text,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon, AddIcon } from '@chakra-ui/icons';

interface Phrase {
  _id?: string;
  text: string;
  author?: string;
  role?: string;
  company?: string;
  order: number;
  active: boolean;
}

const emptyPhrase: Phrase = {
  text: '',
  author: '',
  role: '',
  company: '',
  order: 0,
  active: true,
};

export default function PhrasesEditor() {
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [currentPhrase, setCurrentPhrase] = useState<Phrase>(emptyPhrase);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  useEffect(() => {
    fetchPhrases();
  }, []);

  const fetchPhrases = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/content/phrases');
      if (res.ok) {
        const data = await res.json();
        setPhrases(data);
      }
    } catch (error) {
      toast({
        title: 'Error al cargar frases',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (phrase?: Phrase) => {
    if (phrase) {
      setCurrentPhrase(phrase);
      setIsEditing(true);
    } else {
      setCurrentPhrase(emptyPhrase);
      setIsEditing(false);
    }
    onOpen();
  };

  const handleCloseModal = () => {
    setCurrentPhrase(emptyPhrase);
    setIsEditing(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = isEditing
        ? `/api/content/phrases/${currentPhrase._id}`
        : '/api/content/phrases';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(currentPhrase),
      });

      if (res.ok) {
        toast({
          title: isEditing ? 'Frase actualizada' : 'Frase creada',
          status: 'success',
          duration: 3000,
        });
        fetchPhrases();
        handleCloseModal();
      } else {
        throw new Error('Error al guardar');
      }
    } catch (error) {
      toast({
        title: 'Error al guardar frase',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás segura de eliminar esta frase?')) return;

    try {
      const res = await fetch(`/api/content/phrases/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        toast({
          title: 'Frase eliminada',
          status: 'success',
          duration: 3000,
        });
        fetchPhrases();
      } else {
        throw new Error('Error al eliminar');
      }
    } catch (error) {
      toast({
        title: 'Error al eliminar frase',
        status: 'error',
        duration: 3000,
      });
    }
  };

  if (loading) return <Text>Cargando frases...</Text>;

  return (
    <Box>
      <HStack justify="space-between" mb={6}>
        <Heading size="md">Frases y Testimonios</Heading>
        <Button
          leftIcon={<AddIcon />}
          colorScheme="purple"
          onClick={() => handleOpenModal()}
        >
          Nueva Frase
        </Button>
      </HStack>

      <Box overflowX="auto">
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Texto</Th>
              <Th>Autor</Th>
              <Th>Rol</Th>
              <Th>Activa</Th>
              <Th>Orden</Th>
              <Th>Acciones</Th>
            </Tr>
          </Thead>
          <Tbody>
            {phrases.map((phrase) => (
              <Tr key={phrase._id}>
                <Td maxW="300px" isTruncated>
                  {phrase.text}
                </Td>
                <Td>{phrase.author || '-'}</Td>
                <Td>{phrase.role || '-'}</Td>
                <Td>{phrase.active ? '✓' : '✗'}</Td>
                <Td>{phrase.order}</Td>
                <Td>
                  <HStack spacing={2}>
                    <IconButton
                      aria-label="Editar"
                      icon={<EditIcon />}
                      size="sm"
                      colorScheme="blue"
                      onClick={() => handleOpenModal(phrase)}
                    />
                    <IconButton
                      aria-label="Eliminar"
                      icon={<DeleteIcon />}
                      size="sm"
                      colorScheme="red"
                      onClick={() => handleDelete(phrase._id!)}
                    />
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      <Modal isOpen={isOpen} onClose={handleCloseModal} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {isEditing ? 'Editar Frase' : 'Nueva Frase'}
          </ModalHeader>
          <ModalCloseButton />
          <form onSubmit={handleSubmit}>
            <ModalBody>
              <VStack spacing={4} align="stretch">
                <FormControl isRequired>
                  <FormLabel>Texto</FormLabel>
                  <Textarea
                    value={currentPhrase.text}
                    onChange={(e) =>
                      setCurrentPhrase({ ...currentPhrase, text: e.target.value })
                    }
                    rows={4}
                    placeholder="La frase o testimonio..."
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Autor</FormLabel>
                  <Input
                    value={currentPhrase.author || ''}
                    onChange={(e) =>
                      setCurrentPhrase({ ...currentPhrase, author: e.target.value })
                    }
                    placeholder="Nombre del autor"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Rol/Cargo</FormLabel>
                  <Input
                    value={currentPhrase.role || ''}
                    onChange={(e) =>
                      setCurrentPhrase({ ...currentPhrase, role: e.target.value })
                    }
                    placeholder="CEO, Designer, etc."
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Empresa</FormLabel>
                  <Input
                    value={currentPhrase.company || ''}
                    onChange={(e) =>
                      setCurrentPhrase({ ...currentPhrase, company: e.target.value })
                    }
                    placeholder="Nombre de la empresa"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Orden</FormLabel>
                  <NumberInput
                    value={currentPhrase.order}
                    onChange={(_, val) =>
                      setCurrentPhrase({ ...currentPhrase, order: val })
                    }
                    min={0}
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>

                <FormControl display="flex" alignItems="center">
                  <FormLabel mb={0}>Activa</FormLabel>
                  <Switch
                    isChecked={currentPhrase.active}
                    onChange={(e) =>
                      setCurrentPhrase({
                        ...currentPhrase,
                        active: e.target.checked,
                      })
                    }
                    colorScheme="purple"
                  />
                </FormControl>
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={handleCloseModal}>
                Cancelar
              </Button>
              <Button
                type="submit"
                colorScheme="purple"
                isLoading={saving}
                loadingText="Guardando..."
              >
                {isEditing ? 'Actualizar' : 'Crear'}
              </Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
    </Box>
  );
}
