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
  Badge,
  Switch,
  NumberInput,
  NumberInputField,
  Text,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon, AddIcon } from '@chakra-ui/icons';

interface CareerItem {
  _id?: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements?: string[];
  tags: string[];
  order: number;
}

const emptyCareer: CareerItem = {
  title: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
  achievements: [],
  tags: [],
  order: 0,
};

export default function CareerEditor() {
  const [items, setItems] = useState<CareerItem[]>([]);
  const [currentItem, setCurrentItem] = useState<CareerItem>(emptyCareer);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/content/career');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      toast({
        title: 'Error al cargar experiencia',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item?: CareerItem) => {
    if (item) {
      setCurrentItem(item);
      setIsEditing(true);
    } else {
      setCurrentItem(emptyCareer);
      setIsEditing(false);
    }
    onOpen();
  };

  const handleCloseModal = () => {
    setCurrentItem(emptyCareer);
    setIsEditing(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = isEditing
        ? `/api/content/career/${currentItem._id}`
        : '/api/content/career';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(currentItem),
      });

      if (res.ok) {
        toast({
          title: isEditing ? 'Experiencia actualizada' : 'Experiencia creada',
          status: 'success',
          duration: 3000,
        });
        fetchItems();
        handleCloseModal();
      } else {
        throw new Error('Error al guardar');
      }
    } catch (error) {
      toast({
        title: 'Error al guardar experiencia',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás segura de eliminar esta experiencia?')) return;

    try {
      const res = await fetch(`/api/content/career/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        toast({
          title: 'Experiencia eliminada',
          status: 'success',
          duration: 3000,
        });
        fetchItems();
      } else {
        throw new Error('Error al eliminar');
      }
    } catch (error) {
      toast({
        title: 'Error al eliminar experiencia',
        status: 'error',
        duration: 3000,
      });
    }
  };

  if (loading) return <Text>Cargando experiencia...</Text>;

  return (
    <Box>
      <HStack justify="space-between" mb={6}>
        <Heading size="md">Experiencia Profesional</Heading>
        <Button
          leftIcon={<AddIcon />}
          colorScheme="purple"
          onClick={() => handleOpenModal()}
        >
          Nueva Experiencia
        </Button>
      </HStack>

      <Box overflowX="auto">
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Puesto</Th>
              <Th>Empresa</Th>
              <Th>Periodo</Th>
              <Th>Actual</Th>
              <Th>Orden</Th>
              <Th>Acciones</Th>
            </Tr>
          </Thead>
          <Tbody>
            {items.map((item) => (
              <Tr key={item._id}>
                <Td fontWeight="bold">{item.title}</Td>
                <Td>{item.company}</Td>
                <Td>
                  {item.startDate} - {item.current ? 'Actual' : item.endDate}
                </Td>
                <Td>{item.current ? '✓' : '-'}</Td>
                <Td>{item.order}</Td>
                <Td>
                  <HStack spacing={2}>
                    <IconButton
                      aria-label="Editar"
                      icon={<EditIcon />}
                      size="sm"
                      colorScheme="blue"
                      onClick={() => handleOpenModal(item)}
                    />
                    <IconButton
                      aria-label="Eliminar"
                      icon={<DeleteIcon />}
                      size="sm"
                      colorScheme="red"
                      onClick={() => handleDelete(item._id!)}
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
            {isEditing ? 'Editar Experiencia' : 'Nueva Experiencia'}
          </ModalHeader>
          <ModalCloseButton />
          <form onSubmit={handleSubmit}>
            <ModalBody>
              <VStack spacing={4} align="stretch">
                <FormControl isRequired>
                  <FormLabel>Puesto</FormLabel>
                  <Input
                    value={currentItem.title}
                    onChange={(e) =>
                      setCurrentItem({ ...currentItem, title: e.target.value })
                    }
                    placeholder="UI/UX Designer"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Empresa</FormLabel>
                  <Input
                    value={currentItem.company}
                    onChange={(e) =>
                      setCurrentItem({ ...currentItem, company: e.target.value })
                    }
                    placeholder="Company Name"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Ubicación</FormLabel>
                  <Input
                    value={currentItem.location || ''}
                    onChange={(e) =>
                      setCurrentItem({ ...currentItem, location: e.target.value })
                    }
                    placeholder="Buenos Aires, Argentina"
                  />
                </FormControl>

                <HStack>
                  <FormControl isRequired>
                    <FormLabel>Fecha Inicio</FormLabel>
                    <Input
                      value={currentItem.startDate}
                      onChange={(e) =>
                        setCurrentItem({ ...currentItem, startDate: e.target.value })
                      }
                      placeholder="Ene 2020"
                    />
                  </FormControl>

                  <FormControl isDisabled={currentItem.current}>
                    <FormLabel>Fecha Fin</FormLabel>
                    <Input
                      value={currentItem.endDate || ''}
                      onChange={(e) =>
                        setCurrentItem({ ...currentItem, endDate: e.target.value })
                      }
                      placeholder="Dic 2021"
                    />
                  </FormControl>
                </HStack>

                <FormControl display="flex" alignItems="center">
                  <FormLabel mb={0}>Trabajo Actual</FormLabel>
                  <Switch
                    isChecked={currentItem.current}
                    onChange={(e) =>
                      setCurrentItem({
                        ...currentItem,
                        current: e.target.checked,
                        endDate: e.target.checked ? '' : currentItem.endDate,
                      })
                    }
                    colorScheme="purple"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Descripción</FormLabel>
                  <Textarea
                    value={currentItem.description}
                    onChange={(e) =>
                      setCurrentItem({
                        ...currentItem,
                        description: e.target.value,
                      })
                    }
                    rows={4}
                    placeholder="Descripción del rol y responsabilidades..."
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Logros (uno por línea)</FormLabel>
                  <Textarea
                    value={(currentItem.achievements || []).join('\n')}
                    onChange={(e) =>
                      setCurrentItem({
                        ...currentItem,
                        achievements: e.target.value.split('\n').filter((a) => a.trim()),
                      })
                    }
                    rows={4}
                    placeholder="Logro 1&#10;Logro 2&#10;Logro 3"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Tags (separados por coma)</FormLabel>
                  <Input
                    value={currentItem.tags.join(', ')}
                    onChange={(e) =>
                      setCurrentItem({
                        ...currentItem,
                        tags: e.target.value.split(',').map((t) => t.trim()),
                      })
                    }
                    placeholder="UI/UX, Figma, Diseño"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Orden</FormLabel>
                  <NumberInput
                    value={currentItem.order}
                    onChange={(_, val) =>
                      setCurrentItem({ ...currentItem, order: val })
                    }
                    min={0}
                  >
                    <NumberInputField />
                  </NumberInput>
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
