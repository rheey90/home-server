import { useForm } from '@tanstack/react-form';
import {
  addPlaylistDefaultValues,
  addPlaylistSchema
} from '../../schemas/add-playlist.schema';
import type { AddNewPlaylistProps } from './AddNewPlaylist.interface';
import SmallButton from '../../UI/SmallButton/SmallButton';
import { useMutation } from '@tanstack/react-query';
import type {
  PlaylistCreateResDto,
  PlaylistCreateReqDto
} from '../../page-types/playlists.types';
import { Fetch } from '../../common/fetch';
import ErrorDisplayForModal from '../ErrorDisplayForModal/ErrorDisplayForModal';

function AddNewPlaylist({
  setIsModalOpen,
  setComponentToShowIndex
}: AddNewPlaylistProps) {
  const mutation = useMutation({
    // Check if playlist gets added to queryKey.
    mutationFn: (body: PlaylistCreateReqDto) =>
      Fetch.post<PlaylistCreateReqDto, PlaylistCreateResDto>(
        'playlist',
        true,
        body
      ),
    onSuccess: () => setComponentToShowIndex(0),
    onError: (error) => {
      return (
        <ErrorDisplayForModal
          errorMessage={error.message}
          width="w-300"
          height="h-300"
        />
      );
    }
  });

  const form = useForm({
    defaultValues: addPlaylistDefaultValues,
    validators: {
      onBlur: addPlaylistSchema
    },
    onSubmit: ({ value }) => {
      const dto = {
        title: value.title,
        description: value.description ? value.description : null
      } as PlaylistCreateReqDto;

      mutation.mutate(dto);
    }
  });

  return (
    <>
      <form
        className="flex flex-col justify-center items-center w-300 min-h-300 gap-12"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <div>
          <form.Field
            name="title"
            children={(field) => (
              <>
                <label
                  htmlFor="title"
                  className="block text-[2rem] font-medium text-gray-100 mb-2"
                >
                  Playlist title
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {!field.state.meta.isValid && (
                  <em role="alert" className="text-red-500">
                    {field.state.meta.errors.map((el, idx) => (
                      <p key={idx}>{el?.message}</p>
                    ))}
                  </em>
                )}
              </>
            )}
          />
        </div>
        <div>
          <form.Field
            name="description"
            children={(field) => (
              <>
                <label
                  htmlFor="description"
                  className="block text-[2rem] font-medium text-gray-100 mb-2"
                >
                  Description
                </label>
                <input
                  id="description"
                  name="description"
                  type="text"
                  className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {!field.state.meta.isValid && (
                  <em role="alert" className="text-red-500">
                    {field.state.meta.errors.map((el, idx) => (
                      <p key={idx}>{el?.message}</p>
                    ))}
                  </em>
                )}
              </>
            )}
          />
        </div>
        <div className="flex justify-center items-center gap-10 w-300">
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isPristine, isSubmitting]) => (
              <SmallButton
                buttonText={isSubmitting ? 'Adding...' : 'Add playlist'}
                buttonType="submit"
                disabled={!canSubmit || !isPristine ? false : true}
              />
            )}
          />
          <SmallButton
            buttonText="Close"
            buttonType="button"
            disabled={false}
            onClick={setIsModalOpen}
          />
        </div>
      </form>
    </>
  );
}

export default AddNewPlaylist;
