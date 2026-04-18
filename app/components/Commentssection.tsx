'use client';

export default function CommentSection() {
  const handleSubmit = async (formData: FormData) => {
    console.log(formData.get('message'));
  };
  return (
    <section>
      <h2>Comments</h2>
      <form action={handleSubmit}>
        <input type="text" name="message" />
        <button>Submit</button>
      </form>
    </section>
  );
}
