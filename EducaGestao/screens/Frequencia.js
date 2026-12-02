import { useMemo, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { CampoTexto } from '../components/CampoTexto';
import { Botao } from '../components/Botao';
import { ItemAluno } from '../components/ItemAluno';
import { SeletorTurma } from '../components/SeletorTurma';
import { SecaoRecolhivel } from '../components/SecaoRecolhivel';
import { styles, colors } from '../styles';

export function Frequencia({ dados, usuario, atualizar }) {
  const proprio = usuario.perfil === 'Professor';
  const [turma, setTurma] = useState(dados.turmas[0]?.nome || '');
  const [data, setData] = useState(new Date().toISOString().slice(0, 10));
  const [presencas, setPresencas] = useState({});
  const [justificativas, setJustificativas] = useState({});
  const alunos = useMemo(() => dados.alunos.filter((aluno) => aluno.turma === turma), [dados.alunos, turma]);
  const salvar = () => {
    if (!turma || !data || !alunos.length) return Alert.alert('Chamada incompleta', 'Selecione uma turma com alunos e informe a data.');
    const registros = alunos.map((aluno) => ({ alunoId: aluno.id, nome: aluno.nome, matricula: aluno.matricula, presente: presencas[aluno.id] !== false, justificativa: justificativas[aluno.id] || '' }));
    atualizar('frequencias', (lista) => [{ id: `ch-${Date.now()}`, turma, data, professor: usuario.nome, registros }, ...lista.filter((chamada) => chamada.turma !== turma || chamada.data !== data)]);
    Alert.alert('Chamada registrada', `Frequência salva para ${turma} em ${data}.`);
  };
  const alternar = (id) => setPresencas((atual) => ({ ...atual, [id]: atual[id] === false }));
  const solicitarJustificativa = (aluno) => Alert.prompt ? Alert.prompt('Justificativa', `Ausência de ${aluno.nome}`, (texto) => setJustificativas((atual) => ({ ...atual, [aluno.id]: texto }))) : setJustificativas((atual) => ({ ...atual, [aluno.id]: atual[aluno.id] ? '' : 'Justificativa registrada' }));
  const chamadasTurma = dados.frequencias.filter((chamada) => chamada.turma === turma);
  const registrosTurma = chamadasTurma.flatMap((chamada) => chamada.registros || []);
  const percentualTurma = registrosTurma.length
    ? Math.round((registrosTurma.filter((registro) => registro.presente).length / registrosTurma.length) * 100)
    : null;
  const frequenciaIndividual = alunos.map((aluno) => {
    const registros = registrosTurma.filter((registro) => registro.alunoId === aluno.id);
    const percentual = registros.length ? Math.round((registros.filter((registro) => registro.presente).length / registros.length) * 100) : null;
    return <View key={aluno.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderTopWidth: 1, borderColor: colors.line }}>
      <Text style={{ color: colors.ink, fontSize: 12 }}>{aluno.nome}</Text>
      <Text style={{ color: colors.blue, fontSize: 12, fontWeight: '700' }}>{percentual === null ? 'Sem chamadas' : `${percentual}%`}</Text>
    </View>;
  });
  return (
    <View>
      <Text style={styles.heading}>Frequência dos alunos</Text><Text style={styles.subheading}>{proprio ? 'Registre presença e consulte as chamadas salvas.' : 'Consulte as chamadas e a frequência registrada por turma.'}</Text>
      {proprio && <View style={styles.card}>
        <Text style={styles.sectionTitle}>Nova chamada</Text>
        <SeletorTurma turmas={dados.turmas} value={turma} onChange={setTurma} />
        <CampoTexto label="Data (AAAA-MM-DD)" value={data} onChangeText={setData} />
        <FlatList data={alunos} keyExtractor={(item) => item.id} scrollEnabled={false} renderItem={({ item }) => <ItemAluno aluno={item} presente={presencas[item.id] !== false} justificativa={justificativas[item.id]} onAlternar={() => alternar(item.id)} onJustificativa={() => solicitarJustificativa(item)} />} ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyText}>Cadastre alunos para iniciar a chamada.</Text></View>} />
        <Botao titulo="Salvar chamada" onPress={salvar} />
      </View>}
      {!proprio && <View style={styles.card}>
        <Text style={styles.sectionTitle}>Frequência da turma · {turma}</Text>
        <SeletorTurma turmas={dados.turmas} value={turma} onChange={setTurma} />
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>
          {percentualTurma === null ? 'Sem chamadas registradas' : `${percentualTurma}% de frequência · ${chamadasTurma.length} chamadas`}
        </Text>
        <SecaoRecolhivel titulo="Detalhes das chamadas" resumo="Presenças e justificativas">
          {chamadasTurma.length ? chamadasTurma.map((chamada) => <View key={chamada.id} style={{ borderTopWidth: 1, borderColor: colors.line, paddingTop: 10, marginTop: 8 }}>
            <Text style={{ color: colors.ink, fontWeight: '700', fontSize: 13 }}>{chamada.data} · {chamada.professor}</Text>
            {chamada.demonstracao && <Text style={{ color: colors.amber, fontSize: 10, fontWeight: '700', marginTop: 3 }}>CHAMADA DEMONSTRATIVA</Text>}
            {(chamada.registros || []).map((registro) => <View key={registro.alunoId} style={{ paddingVertical: 7 }}>
              <Text style={{ color: registro.presente ? colors.green : colors.red, fontSize: 12, fontWeight: '700' }}>{registro.presente ? 'Presente' : 'Ausente'} · {registro.nome}</Text>
              {!!registro.justificativa && <Text style={{ color: colors.muted, fontSize: 11, marginTop: 2 }}>Justificativa: {registro.justificativa}</Text>}
            </View>)}
          </View>) : <Text style={styles.emptyText}>Nenhuma chamada registrada para esta turma.</Text>}
        </SecaoRecolhivel>
        <SecaoRecolhivel titulo="Frequência individual" resumo={`${alunos.length} alunos`}>
          {frequenciaIndividual}
        </SecaoRecolhivel>
      </View>}
      {proprio && <View style={styles.card}><Text style={styles.sectionTitle}>Frequência individual · {turma}</Text>{frequenciaIndividual}<Text style={{ color: colors.muted, fontSize: 11, marginTop: 7 }}>Chamadas registradas para a turma: {chamadasTurma.length}</Text></View>}
    </View>
  );
}