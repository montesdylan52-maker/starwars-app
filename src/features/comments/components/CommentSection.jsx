import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { commentSchema } from '../schemas/commentSchema';
import {
  getCommentsByCharacter,
  createComment,
  updateComment,
  deleteComment,
} from '../services/comments';

const STORAGE_KEY = 'starwars-comments';

const getStoredComments = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : {};
};

const saveStoredComments = (allComments) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allComments));
};

const CommentSection = ({ characterId, characterName }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(commentSchema),
  });

  useEffect(() => {
    const loadComments = async () => {
      setIsLoading(true);
      setIsError(false);

      const stored = getStoredComments();

      if (stored[characterId]) {
        const enriched = stored[characterId].map((c) =>
          c.characterName ? c : { ...c, characterName }
        );
        setComments(enriched);
        saveStoredComments({ ...stored, [characterId]: enriched });
        setIsLoading(false);
        return;
      }

      try {
        const data = await getCommentsByCharacter(characterId);
        const initialComments = data
          .slice(0, 3)
          .map((c) => ({ ...c, characterName }));
        setComments(initialComments);

        const updatedStore = { ...stored, [characterId]: initialComments };
        saveStoredComments(updatedStore);
      } catch (error) {
        setIsError(true);
        toast.error('No se pudieron cargar los comentarios');
      } finally {
        setIsLoading(false);
      }
    };

    loadComments();
  }, [characterId, characterName]);

  const persistComments = (updatedComments) => {
    setComments(updatedComments);
    const stored = getStoredComments();
    saveStoredComments({ ...stored, [characterId]: updatedComments });
  };

  const onSubmit = async (formData) => {
    try {
      if (editingId) {
        const editingComment = comments.find((c) => c.id === editingId);

        if (!editingComment?.isLocal) {
          await updateComment(editingId, { ...formData, postId: characterId });
        }

        const updated = comments.map((c) =>
          c.id === editingId ? { ...c, ...formData } : c
        );
        persistComments(updated);
        toast.success('Comentario actualizado');
        setEditingId(null);
      } else {
        const newComment = await createComment({
          ...formData,
          postId: characterId,
        });
        const updated = [
          { ...newComment, id: Date.now(), isLocal: true, characterName },
          ...comments,
        ];
        persistComments(updated);
        toast.success('Comentario agregado');
      }
      reset();
    } catch (error) {
      toast.error('Ocurrió un error al guardar el comentario');
    }
  };

  const handleEdit = (comment) => {
    setEditingId(comment.id);
    reset({ name: comment.name, body: comment.body });
  };

  const handleDelete = async (id) => {
    try {
      const commentToDelete = comments.find((c) => c.id === id);

      if (!commentToDelete?.isLocal) {
        await deleteComment(id);
      }

      const updated = comments.filter((c) => c.id !== id);
      persistComments(updated);
      toast.success('Comentario eliminado');
    } catch (error) {
      toast.error('No se pudo eliminar el comentario');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    reset({ name: '', body: '' });
  };

  return (
    <div className="mt-10 max-w-2xl mx-auto">
      <h3 className="text-xl font-bold mb-4">Comentarios</h3>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 mb-6 bg-base-200 p-4 rounded-lg"
      >
        <div>
          <input
            {...register('name')}
            placeholder="Tu nombre"
            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
          />
          {errors.name && (
            <p className="text-error text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <textarea
            {...register('body')}
            placeholder="Escribí un comentario..."
            rows={3}
            className={`textarea textarea-bordered w-full ${errors.body ? 'textarea-error' : ''}`}
          />
          {errors.body && (
            <p className="text-error text-sm mt-1">{errors.body.message}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary flex-1"
          >
            {editingId ? 'Guardar cambios' : 'Comentar'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="btn btn-ghost"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {isLoading && <p className="text-center opacity-70">Cargando comentarios...</p>}
      {isError && (
        <p className="text-center text-error">
          Ocurrió un error al cargar los comentarios.
        </p>
      )}

      <div className="flex flex-col gap-3">
        <AnimatePresence>
          {!isLoading &&
            comments.map((comment) => (
              <motion.div
                key={comment.id}
                layout
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="bg-base-100 border border-base-300 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-primary">{comment.name}</p>
                    {comment.characterName && (
                      <p className="text-xs opacity-50">sobre {comment.characterName}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(comment)}
                      className="btn btn-xs btn-outline"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="btn btn-xs btn-outline btn-error"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
                <p className="text-sm opacity-80 mt-1">{comment.body}</p>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {!isLoading && comments.length === 0 && (
        <p className="text-center opacity-70">Todavía no hay comentarios.</p>
      )}
    </div>
  );
};

export default CommentSection;