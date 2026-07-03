import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { postSchema } from '../schemas/postSchema';
import { createPost } from '../services/posts';

const PostForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(postSchema),
  });

  const onSubmit = async (data) => {
    try {
      const result = await createPost(data);
      console.log('Post creado:', result);
      alert('¡Post creado con éxito!');
      reset();
    } catch (error) {
      console.error('Error al crear el post:', error);
      alert('Hubo un error al crear el post.');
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