interface MyNameProps {
  name: string;
  id?: string;
  password?: number;
}
// ?를 붙여주면 있으면 보여주고 없으면 안보여줌.
// id = 'id1234' 로 디폴트값을 지정해 줄 수 있다.
// password는 값이 없으면 생성되지 않는다.
export function MyName({ name, id = 'id1234', password }: MyNameProps) {
  return (
    <>
      <div className="text-3xl font-bold underline">My Name: {name}</div>
      <div>ID: {id}</div>
      {password && <div>Password: {password}</div>}
    </>
  );
}
