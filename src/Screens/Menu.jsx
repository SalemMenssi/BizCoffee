import CheckBox from '@react-native-community/checkbox';
import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Animated,
  Easing,
  Modal,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Menu = () => {
  const [menuData, setMenuData] = useState([
    {
      id: '1',
      categoryName: 'Coffee',
      items: [
        {name: 'Espresso', price: '$2.50'},
        {name: 'Latte', price: '$3.00'},
      ],
      expanded: false,
      animation: new Animated.Value(0),
    },
    {
      id: '2',
      categoryName: 'Tea',
      items: [
        {name: 'Green Tea', price: '$2.00'},
        {name: 'Black Tea', price: '$2.20'},
      ],
      expanded: false,
      animation: new Animated.Value(0),
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [modalType, setModalType] = useState(''); // 'item' or 'category'
  const [nameInput, setNameInput] = useState('');
  const [priceInput, setPriceInput] = useState('');

  const toggleCategory = id => {
    setMenuData(prevMenuData =>
      prevMenuData.map(category => {
        if (category.id === id) {
          const isExpanded = !category.expanded;
          Animated.timing(category.animation, {
            toValue: isExpanded ? category.items.length * 30 : 0,
            duration: 300,
            useNativeDriver: false,
            easing: Easing.out(Easing.ease),
          }).start();
          return {...category, expanded: isExpanded};
        }
        return category;
      }),
    );
  };

  const openModal = (type, category = null, editMode = false, item = null) => {
    setModalType(type);
    setCurrentCategory(category);
    setIsEditMode(editMode);
    setNameInput(
      editMode ? (type === 'category' ? category.categoryName : item.name) : '',
    );
    setPriceInput(editMode && type === 'item' ? item.price : '');
    setModalVisible(true);
  };

  const addCategory = () => {
    const newCategory = {
      id: (menuData.length + 1).toString(),
      categoryName: nameInput,
      items: [],
      expanded: false,
      animation: new Animated.Value(0),
    };
    setMenuData(prevMenuData => [...prevMenuData, newCategory]);
    closeModal();
  };

  const editCategory = () => {
    setMenuData(prevMenuData =>
      prevMenuData.map(category =>
        category.id === currentCategory.id
          ? {...category, categoryName: nameInput}
          : category,
      ),
    );
    closeModal();
  };

  const deleteCategory = categoryId => {
    setMenuData(prevMenuData =>
      prevMenuData.filter(category => category.id !== categoryId),
    );
  };

  const addItem = () => {
    const newItem = {name: nameInput, price: priceInput};
    setMenuData(prevMenuData =>
      prevMenuData.map(category => {
        if (category.id === currentCategory.id) {
          const updatedItems = [...category.items, newItem];
          const newHeight = updatedItems.length * 30;
          Animated.timing(category.animation, {
            toValue: newHeight,
            duration: 300,
            useNativeDriver: false,
            easing: Easing.out(Easing.ease),
          }).start();
          return {...category, items: updatedItems};
        }
        return category;
      }),
    );
    closeModal();
  };

  const deleteItem = (category, index) => {
    setMenuData(prevMenuData =>
      prevMenuData.map(cat => {
        if (cat.id === category.id) {
          const updatedItems = [...cat.items];
          updatedItems.splice(index, 1);
          const newHeight = updatedItems.length * 30;
          Animated.timing(cat.animation, {
            toValue: newHeight,
            duration: 300,
            useNativeDriver: false,
            easing: Easing.out(Easing.ease),
          }).start();
          return {...cat, items: updatedItems};
        }
        return cat;
      }),
    );
  };

  const editItem = index => {
    setMenuData(prevMenuData =>
      prevMenuData.map(category => {
        if (category.id === currentCategory.id) {
          const updatedItems = [...category.items];
          updatedItems[index] = {name: nameInput, price: priceInput};
          return {...category, items: updatedItems};
        }
        return category;
      }),
    );
    closeModal();
  };

  const closeModal = () => {
    setModalVisible(false);
    setNameInput('');
    setPriceInput('');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        style={styles.LinearHeader}
        colors={['#fad95b', '#a87f2e']}
        angle={120}
        useAngle={true}>
        <Text style={styles.title}>Menu</Text>
      </LinearGradient>
      <View style={styles.toolbar}>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => openModal('category')}>
          <Icon name="add-circle-outline" size={24} color="#333" />
          <Text style={styles.toolbarText}>Add Category</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() =>
            currentCategory && openModal('category', currentCategory, true)
          }
          disabled={!currentCategory}>
          <Icon
            name="create-outline"
            size={24}
            color={currentCategory ? '#333' : '#ccc'}
          />
          <Text style={styles.toolbarText}>Edit Category</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => currentCategory && deleteCategory(currentCategory.id)}
          disabled={!currentCategory}>
          <Icon
            name="trash-outline"
            size={24}
            color={currentCategory ? '#333' : '#ccc'}
          />
          <Text style={styles.toolbarText}>Delete Category</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoryContent}>
        <FlatList
          data={menuData}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View
              style={[
                styles.categoryContainer,
                {height: item.expanded && item.items.length * 37 + 50},
              ]}>
              <CheckBox
                value={
                  currentCategory && currentCategory.id == item.id
                    ? true
                    : false
                }
                onChange={() => setCurrentCategory(item)}
              />
              <View style={{width: '100%'}}>
                <TouchableOpacity
                  style={{
                    justifyContent: 'space-between',
                    position: 'relative',
                    width: '90%',
                  }}
                  onPress={() => toggleCategory(item.id)}>
                  <View style={styles.categoryHeader}>
                    <Icon name="cafe" size={24} color="#333" />
                    <Text style={styles.categoryTitle}>
                      {item.categoryName}
                    </Text>
                    <TouchableOpacity onPress={() => openModal('item', item)}>
                      <Icon name="add-circle-outline" size={24} color="#333" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
                <Animated.View
                  style={[styles.itemsContainer, {height: item.animation}]}>
                  {item.expanded &&
                    item.items.map((menuItem, index) => (
                      <View key={index} style={styles.itemContainer}>
                        <Text style={styles.itemText}>{menuItem.name}</Text>
                        <Text style={styles.priceText}>{menuItem.price}</Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            width: '25%',
                            gap: 15,
                          }}>
                          <TouchableOpacity
                            onPress={() =>
                              openModal('item', item, true, menuItem)
                            }>
                            <Icon
                              name="create-outline"
                              size={20}
                              color="#0c375a"
                            />
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => deleteItem(item, index)}>
                            <Icon
                              name="trash-outline"
                              size={20}
                              color="#0c375a"
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))}
                </Animated.View>
              </View>
            </View>
          )}
        />
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {isEditMode ? 'Edit' : 'Add'}{' '}
              {modalType === 'category' ? 'Category' : 'Item'}
            </Text>
            <TextInput
              placeholder={`${
                modalType === 'category' ? 'Category' : 'Item'
              } Name`}
              value={nameInput}
              onChangeText={setNameInput}
              style={styles.input}
            />
            {modalType === 'item' && (
              <TextInput
                placeholder="Price"
                value={priceInput}
                onChangeText={setPriceInput}
                style={styles.input}
                keyboardType="numeric"
              />
            )}
            <TouchableOpacity
              style={styles.ButtonModal}
              onPress={
                isEditMode
                  ? modalType === 'category'
                    ? editCategory
                    : () =>
                        editItem(
                          currentCategory.items.findIndex(
                            item => item.name === nameInput,
                          ),
                        )
                  : modalType === 'category'
                  ? addCategory
                  : addItem
              }>
              <Text style={styles.ButtonTextModal}>
                {isEditMode ? 'Save Changes' : `Add ${modalType}`}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.ButtonModal, {backgroundColor: '#e01f1f'}]}
              onPress={closeModal}>
              <Text style={styles.ButtonTextModal}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0c375a',
    textAlign: 'center',
  },
  LinearHeader: {
    paddingVertical: 30,
    marginBottom: 50,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 50,
  },
  toolbarText: {fontSize: 12, color: '#333', textAlign: 'center'},
  categoryContent: {
    paddingHorizontal: 20,
  },
  categoryContainer: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 20,
    flexDirection: 'row',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 30,
  },
  categoryTitle: {fontSize: 20, fontWeight: 'bold', marginLeft: 10},
  itemsContainer: {},
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    paddingLeft: 20,
    backgroundColor: '#fad95b',
    marginVertical: 1,
    paddingHorizontal: 10,
    minHeight: 35,
  },
  itemText: {fontSize: 16, width: '30%', color: '#0c375a'},
  priceText: {fontSize: 16, width: '25%', color: '#0c375a'},
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  modalTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 10},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginVertical: 8,
    borderRadius: 4,
  },
  ButtonModal: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 5,
    backgroundColor: '#62adea',
  },
  ButtonTextModal: {textAlign: 'center', color: '#fff', fontWeight: 'bold'},
});
