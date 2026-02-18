import { ButtonIcon } from "@/components/ButtonIcon";
import { Header } from "@/components/Header";
import { Title } from "@/components/Title";
import { View } from "react-native";
import { StackRoutesProps } from "@/routes/StackRoutes";
import { useRoute } from "@react-navigation/native";

type Props = StackRoutesProps<"product">;

export function Product({ navigation, route }: Props) {
  //   const { params } = useRoute<Props['route']>(); //Outra forma de acessar os params da rota, usando o hook useRoute

  return (
    <View style={{ flex: 1, padding: 32, paddingTop: 54 }}>
      <Header>
        <ButtonIcon
          name="arrow-circle-left"
          onPress={() => navigation.goBack()}
        />
        <Title>Product {route.params?.id}</Title>
      </Header>
    </View>
  );
}
