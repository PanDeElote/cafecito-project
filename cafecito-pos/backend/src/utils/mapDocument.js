export function mapDocument(document) {
  const obj = document?.toObject
    ? document.toObject()
    : document;

  const { _id, __v, ...rest } = obj;

  return {
    id: _id.toString(),
    ...rest,
  };
}