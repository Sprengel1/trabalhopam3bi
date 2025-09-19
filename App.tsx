import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  Image,
  Pressable,
} from 'react-native';

type Produto = {
  id: number;
  nome: string;
  marca: string;
  preco: number;
  descricao: string;
  foto: string;
};

const produtos: Produto[] = [
  {
    id: 1,
    nome: "Teclado mecânico Corsair K70 60%",
    marca: "Logitech",
    preco: 250,
    descricao: "Mouse gamer com alta precisão e iluminação RGB.",
    foto: "https://tse4.mm.bing.net/th/id/OIP.bPl3R1qP-Agt5mcttILp1QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    nome: "Mouse attack shark x3 Wireless",
    marca: "Corsair",
    preco: 650,
    descricao: "ATTACK SHARK X3 Wireless Gaming Mouse, 49g Ergonomic Computer Mouse, Triple Modes PAW3395 26K DPI Optical Sensor, 200h Battery Life, Programmable Buttons, Gaming Accessories for PC/Laptop/Mac (White)",
    foto: "https://m.media-amazon.com/images/I/51rOBkWAQHL._AC_SL1498_.jpg",
  },
  {
    id: 3,
    nome: "Monitor Samsung 24\"",
    marca: "Samsung",
    preco: 1200,
    descricao: "Monitor Full HD com painel IPS e 75Hz.",
    foto: "https://cdn.awsli.com.br/2500x2500/2547/2547358/produto/207713184/monitor-samsung-24-led-curvo-full-hd--hdmi-e-vga--vesa--freesync---lc24f390fhlmz-5w4l60ls6a.jpg",
  },
  {
    id: 4,
    nome: "SSD Kingston 1TB",
    marca: "Kingston",
    preco: 700,
    descricao: "SSD rápido com tecnologia NVMe para alta performance.",
    foto: "https://th.bing.com/th/id/R.05b7cb5f3a84a643c04afed6b86d6287?rik=4b3pvZtdulfLxg&pid=ImgRaw&r=0",
  },
  {
    id: 5,
    nome: "Placa de Vídeo NVIDIA RTX 3060",
    marca: "NVIDIA",
    preco: 3500,
    descricao: "Placa de vídeo para jogos e edição gráfica.",
    foto: "https://images.kabum.com.br/produtos/fotos/384627/placa-de-video-msi-nvidia-geforce-rtx-3060-ventus-2x-12gb-gddr6-dlss-ray-tracing-912-v397-272_1663850312_original.jpg",
  },
  {
    id: 6,
    nome: "Gabinete NZXT H510",
    marca: "NZXT",
    preco: 800,
    descricao: "Gabinete com fluxo de ar otimizado e vidro temperado.",
    foto: "https://tse4.mm.bing.net/th/id/OIP.67NYw84MQIFd0xhjNLbh6AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 7,
    nome: "Fonte Corsair 650W",
    marca: "Corsair",
    preco: 450,
    descricao: "Fonte modular com certificação 80 Plus Gold.",
    foto: "https://tse2.mm.bing.net/th/id/OIP.BiX4M2CGApG0n8RpFtC2_AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);

  function abrirModal(produto: Produto) {
    setProdutoSelecionado(produto);
    setModalVisible(true);
  }

  function fecharModal() {
    setModalVisible(false);
    setProdutoSelecionado(null);
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {produtos.map((produto) => (
          <View key={produto.id} style={styles.box}>
            <Text style={styles.nome}>{produto.nome}</Text>
            <Text style={styles.text}><Text style={styles.label}>Marca:</Text> {produto.marca}</Text>
            <Text style={styles.text}><Text style={styles.label}>Preço:</Text> R$ {produto.preco.toFixed(2)}</Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={() => abrirModal(produto)}
            >
              <Text style={styles.botaoTexto}>Descrição</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={fecharModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            {produtoSelecionado && (
              <>
                <Text style={styles.modalNome}>{produtoSelecionado.nome}</Text>
                <Image 
                  source={{ uri: produtoSelecionado.foto }} 
                  style={styles.modalImagem} 
                  resizeMode="contain"
                />
                <Text style={styles.modalDescricao}>{produtoSelecionado.descricao}</Text>

                <Pressable style={styles.modalBotao} onPress={fecharModal}>
                  <Text style={styles.modalBotaoTexto}>Fechar</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E2EAF4',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  box: {
    backgroundColor: '#fff',
    width: '90%',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    marginBottom: 6,
    color: '#000',
  },
  label: {
    fontWeight: 'bold',
  },
  botao: {
    marginTop: 10,
    backgroundColor: '#A93E3E',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Modal styles
  modalBackground: {
    flex:1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems:'center',
  },
  modalBox: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
  },
  modalNome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalImagem: {
    width: 250,
    height: 150,
    marginBottom: 15,
  },
  modalDescricao: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#555',
  },
  modalBotao: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 5,
  },
  modalBotaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
