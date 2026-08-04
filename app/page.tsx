import FetchVanilla from './components/2-advanced-book/6-Data fetching/Vanila';
import LifeCycle from './components/1-basic-book/3-Lifecycle and Hook/LifeCycle';
import FetchAxios from './components/2-advanced-book/6-Data fetching/Axios';
import FetchExamplePost from './components/2-advanced-book/6-Data fetching/Vanilla.POST';
import FetchExampleAxiosPost from './components/2-advanced-book/6-Data fetching/Axios.POST';
import FetchVanillaWithHeaders from './components/2-advanced-book/6-Data fetching/VanillaHeaders';
// import TextInput from './components/1-basic-book/6-Part Forms and User Input/2-OnChange';
import CheckboxExample from './components/1-basic-book/6-Part Forms and User Input/3-CheckboxExample';
// import ControlledForm from './components/1-basic-book/6-Part Forms and User Input/1-ControlledForm';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <Link href="/dashboard">Dashboard</Link>
      <h1>Main Page</h1>
      {/* <ControlledForm /> */}
      {/* <FetchVanilla /> */}
      {/* <FetchExamplePost /> */}
      {/* <FetchExampleAxiosPost /> */}
      {/* <FetchVanillaWithHeaders /> */}
      <LifeCycle />
      {/* <CheckboxExample /> */}
      {/* <TextInput/> */}
    </div>
  );
}
