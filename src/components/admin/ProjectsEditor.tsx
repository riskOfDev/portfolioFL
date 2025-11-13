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

interface Project {
  _id?: string;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  images?: string[];
  figmaUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
  featured: boolean;
  order: number;
  readme?: string;
}

const emptyProject: Project = {
  title: '',
  description: '',
  category: '',
  thumbnail: '',
  images: [],
  figmaUrl: '',
  liveUrl: '',
  githubUrl: '',
  tags: [],
  featured: false,
  order: 0,
  readme: '',
};

export default function ProjectsEditor() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project>(emptyProject);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/content/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (error) {
      toast({
        title: 'Error al cargar proyectos',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (project?: Project) => {
    if (project) {
      setCurrentProject(project);
      setIsEditing(true);
    } else {
      setCurrentProject(emptyProject);
      setIsEditing(false);
    }
    onOpen();
  };

  const handleCloseModal = () => {
    setCurrentProject(emptyProject);
    setIsEditing(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = isEditing
        ? `/api/content/projects/${currentProject._id}`
        : '/api/content/projects';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(currentProject),
      });

      if (res.ok) {
        toast({
          title: isEditing ? 'Proyecto actualizado' : 'Proyecto creado',
          status: 'success',
          duration: 3000,
        });
        fetchProjects();
        handleCloseModal();
      } else {
        throw new Error('Error al guardar');
      }
    } catch (error) {
      toast({
        title: 'Error al guardar proyecto',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás segura de eliminar este proyecto?')) return;

    try {
      const res = await fetch(`/api/content/projects/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        toast({
          title: 'Proyecto eliminado',
          status: 'success',
          duration: 3000,
        });
        fetchProjects();
      } else {
        throw new Error('Error al eliminar');
      }
    } catch (error) {
      toast({
        title: 'Error al eliminar proyecto',
        status: 'error',
        duration: 3000,
      });
    }
  };

  if (loading) return <Text>Cargando proyectos...</Text>;

  return (
    <Box>
      <HStack justify="space-between" mb={6}>
        <Heading size="md">Proyectos</Heading>
        <Button
          leftIcon={<AddIcon />}
          colorScheme="purple"
          onClick={() => handleOpenModal()}
        >
          Nuevo Proyecto
        </Button>
      </HStack>

      <Box overflowX="auto">
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Título</Th>
              <Th>Categoría</Th>
              <Th>Tags</Th>
              <Th>Destacado</Th>
              <Th>Orden</Th>
              <Th>Acciones</Th>
            </Tr>
          </Thead>
          <Tbody>
            {projects.map((project) => (
              <Tr key={project._id}>
                <Td fontWeight="bold">{project.title}</Td>
                <Td>{project.category}</Td>
                <Td>
                  {project.tags.map((tag, i) => (
                    <Badge key={i} mr={1} colorScheme="purple">
                      {tag}
                    </Badge>
                  ))}
                </Td>
                <Td>{project.featured ? '⭐' : '-'}</Td>
                <Td>{project.order}</Td>
                <Td>
                  <HStack spacing={2}>
                    <IconButton
                      aria-label="Editar"
                      icon={<EditIcon />}
                      size="sm"
                      colorScheme="blue"
                      onClick={() => handleOpenModal(project)}
                    />
                    <IconButton
                      aria-label="Eliminar"
                      icon={<DeleteIcon />}
                      size="sm"
                      colorScheme="red"
                      onClick={() => handleDelete(project._id!)}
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
            {isEditing ? 'Editar Proyecto' : 'Nuevo Proyecto'}
          </ModalHeader>
          <ModalCloseButton />
          <form onSubmit={handleSubmit}>
            <ModalBody>
              <VStack spacing={4} align="stretch">
                <FormControl isRequired>
                  <FormLabel>Título</FormLabel>
                  <Input
                    value={currentProject.title}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, title: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Descripción</FormLabel>
                  <Textarea
                    value={currentProject.description}
                    onChange={(e) =>
                      setCurrentProject({
                        ...currentProject,
                        description: e.target.value,
                      })
                    }
                    rows={3}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Categoría</FormLabel>
                  <Input
                    value={currentProject.category}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, category: e.target.value })
                    }
                    placeholder="Web Design, UI/UX, Branding..."
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Thumbnail (URL)</FormLabel>
                  <Input
                    value={currentProject.thumbnail}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, thumbnail: e.target.value })
                    }
                    placeholder="/thumbnails/project.jpg"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>URL Figma</FormLabel>
                  <Input
                    value={currentProject.figmaUrl || ''}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, figmaUrl: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>URL Sitio Live</FormLabel>
                  <Input
                    value={currentProject.liveUrl || ''}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, liveUrl: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>URL GitHub</FormLabel>
                  <Input
                    value={currentProject.githubUrl || ''}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, githubUrl: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Tags (separados por coma)</FormLabel>
                  <Input
                    value={currentProject.tags.join(', ')}
                    onChange={(e) =>
                      setCurrentProject({
                        ...currentProject,
                        tags: e.target.value.split(',').map((t) => t.trim()),
                      })
                    }
                    placeholder="React, Design, UI/UX"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Orden</FormLabel>
                  <NumberInput
                    value={currentProject.order}
                    onChange={(_, val) =>
                      setCurrentProject({ ...currentProject, order: val })
                    }
                    min={0}
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>

                <FormControl display="flex" alignItems="center">
                  <FormLabel mb={0}>Proyecto Destacado</FormLabel>
                  <Switch
                    isChecked={currentProject.featured}
                    onChange={(e) =>
                      setCurrentProject({
                        ...currentProject,
                        featured: e.target.checked,
                      })
                    }
                    colorScheme="purple"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>README (Markdown)</FormLabel>
                  <Textarea
                    value={currentProject.readme || ''}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, readme: e.target.value })
                    }
                    rows={5}
                    placeholder="## Descripción del proyecto..."
                    fontFamily="monospace"
                    fontSize="sm"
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
