import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { postSchema } from '../schemas/postSchema.js';
import { createPost } from '../services/posts.js';
import { usePosts } from '../context/PostsContext.jsx';

const PostForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(postSchema),
  });

  const navigate = useNavigate();
  const { addPost } = usePosts();

  const onSubmit = async (data) => {
    try {
      await createPost(data);
      addPost(data);
      toast.success('¡Post creado con éxito!');
      reset();
      navigate('/news');
    } catch (error) {
      toast.error('Hubo un error al crear el post.');
    }
  };

  return (
    <div className="card bg-base-200 shadow-xl max-w-md mx-auto mt-8">
      <div className="card-body">
        <h2 className="card-title text-xl mb-2">Crear nuevo post</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-medium">Título</label>
            <input
              {...register('title')}
              className={`input input-bordered w-full ${errors.title ? 'input-error' : ''}`}
              placeholder="Título del post"
            />
            {errors.title && (
              <p className="text-error text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Contenido</label>
            <textarea
              {...register('body')}
              className={`textarea textarea-bordered w-full ${errors.body ? 'textarea-error' : ''}`}
              rows={4}
              placeholder="Escribí el contenido..."
            />
            {errors.body && (
              <p className="text-error text-sm mt-1">{errors.body.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full"
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Enviando...
              </>
            ) : (
              'Crear post'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostForm;